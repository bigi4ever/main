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
