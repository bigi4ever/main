"""Download prices and analyst data from Yahoo Finance (via yfinance)."""
from __future__ import annotations

import json
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from typing import Callable

import pandas as pd

from .indicators import last_rsi

CACHE_DIR = Path.home() / ".stock_ranker_cache"
INFO_FIELDS = [
    "shortName", "sector", "industry", "currentPrice", "regularMarketPrice",
    "targetMeanPrice", "targetHighPrice", "targetLowPrice", "targetMedianPrice",
    "recommendationMean", "recommendationKey", "numberOfAnalystOpinions",
    "marketCap", "forwardPE", "trailingPE",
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
            price = info.get("currentPrice") or info.get("regularMarketPrice")
            if price is None and close is not None and len(close):
                price = float(close.iloc[-1])
            rows[t] = {
                "ticker": t,
                "name": info.get("shortName") or t,
                "sector": sector,
                "industry": info.get("industry"),
                "yahoo_sector": info.get("sector"),
                "price": price,
                "target_mean": info.get("targetMeanPrice"),
                "target_high": info.get("targetHighPrice"),
                "target_low": info.get("targetLowPrice"),
                "rec_mean": info.get("recommendationMean"),
                "rec_key": info.get("recommendationKey"),
                "analysts": info.get("numberOfAnalystOpinions"),
                "market_cap": info.get("marketCap"),
                "forward_pe": info.get("forwardPE"),
                "rsi": last_rsi(close, rsi_period) if close is not None else None,
                "change_1m": _pct_change(close, 21),
                "error": info.get("error"),
            }
            done += 1
            if progress:
                progress(done, total, t)
    return pd.DataFrame([rows[t] for t in tickers if t in rows])


def _pct_change(close: pd.Series | None, days: int) -> float | None:
    if close is None or len(close) <= days:
        return None
    return float(close.iloc[-1] / close.iloc[-1 - days] - 1)
