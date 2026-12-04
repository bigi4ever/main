import math
import sys
import types

import numpy as np
import pandas as pd
import pytest

from stock_ranker import data, indicators, report, scoring


def test_rsi_extremes_and_range():
    up = pd.Series(np.arange(1, 60, dtype=float))
    down = up[::-1].reset_index(drop=True)
    assert indicators.last_rsi(up) == pytest.approx(100)
    assert indicators.last_rsi(down) == pytest.approx(0)
    rng = np.random.default_rng(0)
    noisy = pd.Series(100 + rng.normal(0, 1, 300).cumsum())
    r = indicators.rsi(noisy).dropna()
    assert ((r >= 0) & (r <= 100)).all()
    assert indicators.last_rsi(pd.Series([1.0, 2.0])) is None


def test_rsi_matches_known_value():
    # Classic example from Wilder / StockCharts: RSI(14) of this series ends near 70.5 at bar 15
    closes = pd.Series([44.34, 44.09, 44.15, 43.61, 44.33, 44.83, 45.10, 45.42, 45.84, 46.08,
                        45.89, 46.03, 45.61, 46.28, 46.28])
    assert indicators.rsi(closes).iloc[14] == pytest.approx(70.53, abs=0.1)


def test_component_scores():
    assert scoring.upside_score(-0.5) == 0
    assert scoring.upside_score(0.10) == pytest.approx(50)
    assert scoring.upside_score(1.0) == 100
    assert scoring.rating_score(1.0) == 100 and scoring.rating_score(3.0) == 50 and scoring.rating_score(5) == 0
    assert scoring.rsi_score(20) == 100 and scoring.rsi_score(70) == pytest.approx(30)
    assert scoring.rsi_score(90) == 0
    assert math.isnan(scoring.rsi_score(float("nan")))


def make_raw():
    return pd.DataFrame([
        # strong: big upside, strong buy, oversold, well covered
        dict(ticker="AAA", name="A", sector="Energy", price=100, target_mean=140, rec_mean=1.4, analysts=25, rsi=25),
        # weak: target below price, sell-ish, overbought
        dict(ticker="BBB", name="B", sector="Energy", price=100, target_mean=85, rec_mean=3.8, analysts=20, rsi=80),
        # mid
        dict(ticker="CCC", name="C", sector="Utilities", price=50, target_mean=55, rec_mean=2.5, analysts=12, rsi=50),
        # great numbers but only 4 analysts -> shrunk toward neutral
        dict(ticker="DDD", name="D", sector="Utilities", price=10, target_mean=14, rec_mean=1.4, analysts=4, rsi=25),
        # too few analysts -> not ranked
        dict(ticker="EEE", name="E", sector="Utilities", price=10, target_mean=20, rec_mean=1.0, analysts=1, rsi=20),
        # no data at all
        dict(ticker="FFF", name="F", sector="Energy", price=None, target_mean=None, rec_mean=None, analysts=None, rsi=None),
    ])


def test_score_and_rank():
    s = scoring.score(make_raw())
    by = s.set_index("ticker")
    assert list(s["ticker"][:4]) == ["AAA", "DDD", "CCC", "BBB"]
    assert by.loc["AAA", "score"] > 85 and by.loc["AAA", "signal"] == "קנייה חזקה"
    assert by.loc["BBB", "score"] < 30 and by.loc["BBB", "signal"] == "הימנע"
    assert by.loc["DDD", "score"] < by.loc["AAA", "score"]  # same metrics, fewer analysts
    assert pd.isna(by.loc["EEE", "score"]) and pd.isna(by.loc["FFF", "score"])
    assert by.loc["AAA", "rank"] == 1 and by.loc["CCC", "sector_rank"] == 2
    assert by.loc["AAA", "rsi_zone"] == "מכירת יתר"


def test_weights_change_order():
    raw = pd.DataFrame([
        dict(ticker="X", sector="S", price=100, target_mean=140, rec_mean=2.0, analysts=20, rsi=75),
        dict(ticker="Y", sector="S", price=100, target_mean=105, rec_mean=2.0, analysts=20, rsi=22),
    ])
    assert scoring.score(raw, scoring.Weights(upside=100, rating=0, rsi=0))["ticker"][0] == "X"
    assert scoring.score(raw, scoring.Weights(upside=0, rating=0, rsi=100))["ticker"][0] == "Y"


def test_sector_summary_and_export(tmp_path):
    s = scoring.score(make_raw())
    sec = scoring.sector_summary(s)
    assert set(sec["sector"]) == {"Energy", "Utilities"}
    assert sec.set_index("sector").loc["Energy", "top_pick"] == "AAA"
    x = report.export(s, sec, tmp_path / "out.xlsx")
    sheets = pd.read_excel(x, sheet_name=None)
    assert set(sheets) == {"דירוג מניות", "סקטורים"}
    assert sheets["דירוג מניות"]["סימול"].iloc[0] == "AAA"
    c = report.export(s, sec, tmp_path / "out.csv")
    assert "סימול" in c.read_text(encoding="utf-8-sig")


def test_collect_with_fake_yfinance(monkeypatch, tmp_path):
    """Full pipeline with yfinance replaced by a fake (no network)."""
    monkeypatch.setattr(data, "CACHE_DIR", tmp_path)
    idx = pd.date_range("2026-01-01", periods=120, freq="B")
    prices = {"AAA": np.linspace(120, 100, 120), "BBB": np.linspace(80, 100, 120)}
    infos = {
        "AAA": dict(shortName="Alpha", currentPrice=100, targetMeanPrice=130, recommendationMean=1.8, numberOfAnalystOpinions=20),
        "BBB": dict(shortName="Beta", currentPrice=100, targetMeanPrice=95, recommendationMean=3.2, numberOfAnalystOpinions=15),
    }

    fake = types.ModuleType("yfinance")

    def download(tickers, **kw):
        cols = pd.MultiIndex.from_product([tickers, ["Close"]])
        return pd.DataFrame({(t, "Close"): prices[t] for t in tickers}, index=idx)[cols]

    class Ticker:
        def __init__(self, t):
            self.info = infos[t]

    fake.download, fake.Ticker = download, Ticker
    monkeypatch.setitem(sys.modules, "yfinance", fake)

    calls = []
    raw = data.collect({"Energy": ["AAA"], "Materials": ["BBB"]}, progress=lambda *a: calls.append(a))
    assert list(raw["ticker"]) == ["AAA", "BBB"]
    a = raw.set_index("ticker").loc["AAA"]
    assert a["name"] == "Alpha" and a["rsi"] < 5 and a["change_1m"] < 0
    assert calls[-1][0] == calls[-1][1]
    assert (tmp_path / "AAA.json").exists()  # cached
    s = scoring.score(raw)
    assert s["ticker"][0] == "AAA"


def test_assign_real_sectors():
    from stock_ranker import universe
    raw = pd.DataFrame({"sector": ["Custom", "Custom", "Custom"], "yahoo_sector": ["Technology", "Energy", None]})
    assert list(universe.assign_real_sectors(raw)["sector"]) == ["Information Technology", "Energy", "Custom"]


def test_tase_list_loads_and_merges():
    from stock_ranker import universe
    sectors, names = universe.load_tase()
    all_t = [t for ts in sectors.values() for t in ts]
    assert len(all_t) >= 40 and len(all_t) == len(set(all_t))
    assert all(t.endswith(".TA") for t in all_t)
    assert names["TEVA.TA"] == "טבע"
    assert set(sectors) <= set(universe.SECTOR_HE)
    only, desc = universe.get_universe("none", tase=True)
    assert sum(map(len, only.values())) == len(all_t) and 'ת"א' in desc
    both, _ = universe.get_universe("builtin", tase=True)
    assert "AAPL" in both["Information Technology"] and "NICE.TA" in both["Information Technology"]
    assert universe.market_of("LUMI.TA") == 'ת"א' and universe.market_of("AAPL") == 'ארה"ב'


def test_tase_csv_is_editable(tmp_path):
    from stock_ranker import universe
    f = tmp_path / "t.csv"
    f.write_text("ticker,name_he,sector\nteva,טבע,Health Care\n#X.TA,ignored,Energy\nTEVA.TA,טבע,Health Care\n", encoding="utf-8")
    sectors, names = universe.load_tase(f)
    assert sectors == {"Health Care": ["TEVA.TA"]}


def test_normalize_units_agorot_and_mismatch():
    nu = data.normalize_units
    t = lambda m: {"targetMeanPrice": m, "targetHighPrice": None, "targetLowPrice": None}
    p, c, tg, cur = nu(1250, 1240, t(1500), "ILA")          # both in agorot
    assert (p, c, tg["targetMeanPrice"], cur) == (12.5, 12.4, 15.0, "ILS")
    p, _, tg, _ = nu(1250, None, t(15), "ILA")               # target already in shekels
    assert tg["targetMeanPrice"] == pytest.approx(15)
    p, _, tg, cur = nu(100, None, t(120), "USD")
    assert (p, tg["targetMeanPrice"], cur) == (100, 120, "USD")
    assert nu(None, None, t(None), "USD")[0] is None


def test_allow_uncovered_ranks_on_rsi():
    raw = pd.DataFrame([
        dict(ticker="AAA", sector="S", price=100, target_mean=130, rec_mean=1.5, analysts=20, rsi=50),
        dict(ticker="LOW.TA", sector="S", price=10, target_mean=None, rec_mean=None, analysts=None, rsi=22),
        dict(ticker="HIGH.TA", sector="S", price=10, target_mean=None, rec_mean=None, analysts=1, rsi=80),
    ])
    off = scoring.score(raw).set_index("ticker")
    assert off["score"].notna().sum() == 1
    on = scoring.score(raw, scoring.Weights(allow_uncovered=True)).set_index("ticker")
    assert on["score"].notna().all()
    assert on.loc["LOW.TA", "score"] == pytest.approx(0.75 * 50 + 0.25 * 100)
    assert on.loc["LOW.TA", "score"] > on.loc["HIGH.TA", "score"]
    assert on.loc["LOW.TA", "basis"] == "RSI בלבד" and on.loc["AAA", "basis"] == "אנליסטים + RSI"
    assert on.loc["AAA", "score"] == off.loc["AAA", "score"]  # covered stocks unchanged


def test_collect_tase_in_agorot_and_missing(monkeypatch, tmp_path):
    monkeypatch.setattr(data, "CACHE_DIR", tmp_path)
    idx = pd.date_range("2026-01-01", periods=60, freq="B")
    fake = types.ModuleType("yfinance")
    fake.download = lambda tickers, **kw: pd.DataFrame(
        {(t, "Close"): np.linspace(1200, 1300, 60) for t in tickers if t != "NOPE.TA"}, index=idx)

    class Ticker:
        def __init__(self, t):
            self.info = {} if t == "NOPE.TA" else dict(
                shortName="Teva Pharm", currency="ILA", currentPrice=1300,
                targetMeanPrice=1560, recommendationMean=2.0, numberOfAnalystOpinions=6)

    fake.Ticker = Ticker
    monkeypatch.setitem(sys.modules, "yfinance", fake)
    raw = data.collect({"Health Care": ["TEVA.TA", "NOPE.TA"]}).set_index("ticker")
    teva = raw.loc["TEVA.TA"]
    assert teva["price"] == 13.0 and teva["target_mean"] == pytest.approx(15.6)
    assert teva["currency"] == "ILS" and teva["market"] == 'ת"א' and teva["name"] == "טבע"
    assert raw.loc["NOPE.TA", "error"] == "לא נמצא ב-Yahoo"
    s = scoring.score(raw.reset_index()).set_index("ticker")
    assert s.loc["TEVA.TA", "upside"] == pytest.approx(0.2)


def test_price_is_fresh_even_when_analyst_data_is_cached(monkeypatch, tmp_path):
    """Regression: the price used to come from the 12h info cache and never refreshed."""
    monkeypatch.setattr(data, "CACHE_DIR", tmp_path)
    idx = pd.date_range("2026-01-01", periods=40, freq="B")
    live = {"price": 100.0}
    fake = types.ModuleType("yfinance")
    fake.download = lambda tickers, **kw: pd.DataFrame(
        {(t, "Close"): np.r_[np.full(39, 90.0), live["price"]] for t in tickers}, index=idx)

    class Ticker:
        def __init__(self, t):
            self.info = dict(currentPrice=live["price"], targetMeanPrice=120,
                             recommendationMean=2, numberOfAnalystOpinions=10)

    fake.Ticker = Ticker
    monkeypatch.setitem(sys.modules, "yfinance", fake)
    first = data.collect({"S": ["AAA"]}).iloc[0]
    assert first["price"] == 100
    live["price"] = 110.0                     # market moved; info is now cached
    second = data.collect({"S": ["AAA"]}).iloc[0]
    assert second["price"] == 110
    assert second["target_mean"] == 120       # analyst data reused from cache
    assert second["price_time"] == idx[-1]


def test_refresh_prices_only_updates_prices(monkeypatch, tmp_path):
    monkeypatch.setattr(data, "CACHE_DIR", tmp_path)
    idx = pd.date_range("2026-01-01", periods=40, freq="B")
    level = {"AAA": 100.0, "TEVA.TA": 5000.0}  # TEVA.TA in agorot
    info_calls = []
    fake = types.ModuleType("yfinance")
    fake.download = lambda tickers, **kw: pd.DataFrame(
        {(t, "Close"): np.r_[np.linspace(level[t] * 0.8, level[t] * 0.9, 39), level[t]] for t in tickers}, index=idx)

    class Ticker:
        def __init__(self, t):
            info_calls.append(t)
            self.info = dict(currency="ILA" if t.endswith(".TA") else "USD", targetMeanPrice=level[t] * 1.2,
                             recommendationMean=2, numberOfAnalystOpinions=10)

    fake.Ticker = Ticker
    monkeypatch.setitem(sys.modules, "yfinance", fake)
    raw = data.collect({"S": ["AAA", "TEVA.TA"]}, cache_hours=0)
    assert raw.set_index("ticker").loc["TEVA.TA", "price"] == 50.0
    n_info = len(info_calls)

    level.update(AAA=110.0, **{"TEVA.TA": 5500.0})
    new = data.refresh_prices(raw).set_index("ticker")
    assert len(info_calls) == n_info                  # no analyst/info requests
    assert new.loc["AAA", "price"] == 110.0 and new.loc["TEVA.TA", "price"] == 55.0
    assert new.loc["AAA", "target_mean"] == 120.0     # analyst data unchanged
    assert new.loc["AAA", "rsi"] > raw.set_index("ticker").loc["AAA", "rsi"] - 1e-9


def test_history_divisor():
    hd = data.history_divisor
    assert hd(5000, 50.0, 100) == 100      # history in agorot, quote in shekels
    assert hd(50, 50.0, 100) == 1          # history already in shekels
    assert hd(101, 100.0, 1) == 1
    assert hd(None, 50.0, 100) == 100 and hd(5000, None, 100) == 100


def test_failed_price_download_is_flagged_not_silent(monkeypatch, tmp_path):
    """If Yahoo refuses the price download, we must not silently show an old price."""
    monkeypatch.setattr(data, "CACHE_DIR", tmp_path)
    idx = pd.date_range("2026-01-01", periods=40, freq="B")
    state = {"fail": False, "price": 100.0}
    fake = types.ModuleType("yfinance")

    def download(tickers, **kw):
        if state["fail"]:
            raise RuntimeError("Too Many Requests. Rate limited.")
        return pd.DataFrame({(t, "Close"): np.r_[np.full(39, 90.0), state["price"]] for t in tickers}, index=idx)

    class Ticker:
        def __init__(self, t):
            self.info = dict(currentPrice=95.0, targetMeanPrice=120, recommendationMean=2, numberOfAnalystOpinions=10)
            self.fast_info = {"lastPrice": None if state["fail"] else state["price"]}

    fake.download, fake.Ticker = download, Ticker
    monkeypatch.setitem(sys.modules, "yfinance", fake)
    raw = data.collect({"S": ["AAA"]})
    assert raw.loc[0, "price"] == 100 and not raw.loc[0, "price_stale"]

    state.update(fail=True, price=130.0)
    new = data.refresh_prices(raw)
    assert new.loc[0, "price_stale"] and new.loc[0, "price"] == 100   # kept, but flagged
    again = data.collect({"S": ["AAA"]})                               # info is cached
    assert again.loc[0, "price_stale"] and again.loc[0, "price"] == 95.0

    state["fail"] = False
    ok = data.refresh_prices(new)
    assert ok.loc[0, "price"] == 130 and not ok.loc[0, "price_stale"]


def test_live_price_overrides_daily_bar(monkeypatch, tmp_path):
    monkeypatch.setattr(data, "CACHE_DIR", tmp_path)
    daily = pd.date_range("2026-11-01", periods=30, freq="B")
    intraday = pd.date_range("2026-12-11 14:30", periods=6, freq="5min", tz="America/New_York")
    fake = types.ModuleType("yfinance")

    def download(tickers, interval="1d", **kw):
        if interval == "5m":
            return pd.DataFrame({(t, "Close"): np.linspace(140, 139, 6) for t in tickers}, index=intraday)
        return pd.DataFrame({(t, "Close"): np.full(30, 150.0) for t in tickers}, index=daily)

    class Ticker:
        def __init__(self, t):
            self.info = dict(currentPrice=150.0, targetMeanPrice=200, recommendationMean=2, numberOfAnalystOpinions=10)

    fake.download, fake.Ticker = download, Ticker
    monkeypatch.setitem(sys.modules, "yfinance", fake)
    r = data.collect({"S": ["NVDA"]}).iloc[0]
    assert r["price"] == 139.0 and not r["price_stale"]
    assert pd.Timestamp(r["price_time"]).tzinfo is None
