"""Download prices and analyst data from Yahoo Finance (via yfinance)."""
from __future__ import annotations

import json
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from typing import Callable

import numpy as np
import pandas as pd

from .indicators import last_rsi
from .universe import HEBREW_NAMES, is_tase, market_of

CACHE_DIR = Path.home() / ".stock_ranker_cache"
INFO_FIELDS = [
    "shortName", "sector", "industry", "currentPrice", "regularMarketPrice",
    "targetMeanPrice", "targetHighPrice", "targetLowPrice", "targetMedianPrice",
    "recommendationMean", "recommendationKey", "numberOfAnalystOpinions",
    "marketCap", "forwardPE", "trailingPE", "currency",
]

Progress = Callable[[int, int, str], None]


def _cache_path(ticker: str) -> Path:
    return CACHE_DIR / f"{ticker}.json"


def _read_cache(ticker: str, max_age_hours: float) -> dict | None:
    p = _cache_path(ticker)
    if max_age_hours <= 0 or not p.exists():
        return None
    if time.time() - p.stat().st_mtime > max_age_hours * 3600:
        return None
    try:
        return json.loads(p.read_text())
    except Exception:
        return None


def _write_cache(ticker: str, data: dict) -> None:
    try:
        CACHE_DIR.mkdir(exist_ok=True)
        _cache_path(ticker).write_text(json.dumps(data))
    except Exception:
        pass


def fetch_info(ticker: str, cache_hours: float = 12, retries: int = 2) -> dict:
    """Analyst targets, recommendation and basic company data for one ticker."""
    cached = _read_cache(ticker, cache_hours)
    if cached is not None:
        return cached
    import yfinance as yf

    last_err = None
    for attempt in range(retries + 1):
        try:
            info = yf.Ticker(ticker).info or {}
            data = {k: info.get(k) for k in INFO_FIELDS}
            _write_cache(ticker, data)
            return data
        except Exception as e:  # rate limit / network hiccup
            last_err = e
            time.sleep(1.5 * (attempt + 1))
    return {"error": str(last_err)}


def fetch_closes(tickers: list[str], period: str = "6mo") -> dict[str, pd.Series]:
    """Daily closing prices for many tickers in one batched request."""
    import yfinance as yf

    out: dict[str, pd.Series] = {}
    for i in range(0, len(tickers), 100):
        chunk = tickers[i:i + 100]
        df = yf.download(chunk, period=period, interval="1d", auto_adjust=True,
                         group_by="ticker", progress=False, threads=True)
        if df is None or df.empty:
            continue
        for t in chunk:
            try:
                s = df[t]["Close"] if isinstance(df.columns, pd.MultiIndex) else df["Close"]
                s = s.dropna()
                if len(s):
                    out[t] = s
            except KeyError:
                continue
    return out


def collect(universe: dict[str, list[str]], rsi_period: int = 14, workers: int = 8,
            cache_hours: float = 12, progress: Progress | None = None) -> pd.DataFrame:
    """Build one row per stock with the raw data needed for scoring."""
    pairs = [(sector, t) for sector, ts in universe.items() for t in ts]
    tickers = [t for _, t in pairs]
    total = len(tickers) + 1

    if progress:
        progress(0, total, "מוריד מחירים היסטוריים...")
    closes = fetch_closes(tickers)

    rows: dict[str, dict] = {}
    done = 1
    with ThreadPoolExecutor(max_workers=workers) as ex:
        futs = {ex.submit(fetch_info, t, cache_hours): (s, t) for s, t in pairs}
        for fut in as_completed(futs):
            sector, t = futs[fut]
            info = fut.result()
            close = closes.get(t)
            raw_currency = info.get("currency") or ("ILA" if is_tase(t) else None)
            targets = {k: info.get(k) for k in ("targetMeanPrice", "targetHighPrice", "targetLowPrice")}
            quote, _, targets, currency = normalize_units(
                info.get("currentPrice") or info.get("regularMarketPrice"), None, targets, raw_currency)
            # The price history is downloaded fresh on every scan, while `info` may come
            # from the 12-hour cache. So the live price is the last bar of the history
            # (during trading hours Yahoo includes today's bar, ~15-20 min delayed).
            raw_last = float(close.iloc[-1]) if close is not None and len(close) else None
            div = history_divisor(raw_last, quote, default=100 if raw_currency == "ILA" else 1)
            price = raw_last / div if raw_last else quote
            _, _, targets, _ = normalize_units(price, None, targets, currency)  # re-check vs final price
            error = info.get("error")
            if error is None and price is None:
                error = "לא נמצא ב-Yahoo"
            rows[t] = {
                "ticker": t,
                "name": HEBREW_NAMES.get(t) or info.get("shortName") or t,
                "market": market_of(t),
                "sector": sector,
                "industry": info.get("industry"),
                "yahoo_sector": info.get("sector"),
                "currency": currency,
                "price": price,
                "price_time": _last_time(close),
                "price_div": div,
                "target_mean": targets["targetMeanPrice"],
                "target_high": targets["targetHighPrice"],
                "target_low": targets["targetLowPrice"],
                "rec_mean": info.get("recommendationMean"),
                "rec_key": info.get("recommendationKey"),
                "analysts": info.get("numberOfAnalystOpinions"),
                "market_cap": info.get("marketCap"),
                "forward_pe": info.get("forwardPE"),
                "rsi": last_rsi(close, rsi_period) if close is not None else None,
                "change_1m": _pct_change(close, 21),
                "error": error,
            }
            done += 1
            if progress:
                progress(done, total, t)
    return pd.DataFrame([rows[t] for t in tickers if t in rows])


def history_divisor(raw_last: float | None, quote: float | None, default: float) -> float:
    """What to divide the price history by so it matches the quote's unit.

    Normally Yahoo sends both in the same unit (agorot for Tel Aviv), but if
    they disagree by ~100x, trust the quote and rescale the history.
    """
    if not raw_last or not quote or raw_last <= 0 or quote <= 0:
        return default
    return min((1, 100, 0.01), key=lambda d: abs(np.log(raw_last / d / quote)))


def refresh_prices(raw: pd.DataFrame, rsi_period: int = 14) -> pd.DataFrame:
    """Re-download only the price history (one batched request, a few seconds) and
    update price, RSI and monthly change. Analyst data is kept as it is."""
    out = raw.copy()
    closes = fetch_closes(out["ticker"].tolist())
    if "price_div" in out:
        div = out["price_div"]
    else:
        div = out["ticker"].map(lambda t: 100 if is_tase(t) else 1)
    for i, t in out["ticker"].items():
        close = closes.get(t)
        if close is None or not len(close):
            continue  # keep the previous values if this one failed
        close = close / float(div.get(i, 1) or 1)
        out.at[i, "price"] = float(close.iloc[-1])
        out.at[i, "price_time"] = _last_time(close)
        out.at[i, "rsi"] = last_rsi(close, rsi_period)
        out.at[i, "change_1m"] = _pct_change(close, 21)
    return out


def _last_time(close: pd.Series | None):
    if close is None or not len(close):
        return None
    ts = pd.Timestamp(close.index[-1])
    return ts.tz_localize(None) if ts.tzinfo else ts


def _pct_change(close: pd.Series | None, days: int) -> float | None:
    if close is None or len(close) <= days:
        return None
    return float(close.iloc[-1] / close.iloc[-1 - days] - 1)


def normalize_units(price, last_close, targets: dict, currency):
    """Put prices and targets in the same main currency unit.

    Yahoo quotes Tel Aviv stocks in agorot (currency "ILA" = 1/100 shekel);
    we show shekels. Analyst targets are sometimes reported in shekels while
    the price is in agorot (or the reverse), so a target ~100x off the price
    is treated as a unit mix-up and corrected.
    """
    def num(x):
        try:
            v = float(x)
            return v if v > 0 else None
        except (TypeError, ValueError):
            return None

    price, last_close = num(price), num(last_close)
    targets = {k: num(v) for k, v in targets.items()}
    if currency == "ILA":
        price = price / 100 if price else None
        last_close = last_close / 100 if last_close else None
        targets = {k: v / 100 if v else None for k, v in targets.items()}
        currency = "ILS"
    ref = price or last_close
    mean = targets.get("targetMeanPrice")
    if ref and mean:
        ratio = mean / ref
        factor = 0.01 if ratio > 20 else 100 if ratio < 0.05 else 1
        if factor != 1:
            targets = {k: v * factor if v else None for k, v in targets.items()}
    return price, last_close, targets, currency
