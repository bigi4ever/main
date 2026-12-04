"""Turn raw analyst + RSI data into a 0-100 score and a ranking.

Three components, each scored 0-100:

1. Upside   - distance from the price to the analysts' mean target.
              -20% or worse -> 0, +40% or better -> 100, linear between.
2. Rating   - analysts' consensus, recommendationMean on Yahoo's 1-5 scale
              (1 = Strong Buy -> 100, 3 = Hold -> 50, 5 = Sell -> 0).
3. RSI      - for buying: oversold is an opportunity, overbought is a risk.
              RSI <= 30 -> 100, 30..70 linear 100 -> 30, 70..85 linear 30 -> 0.

The two analyst components are pulled toward neutral (50) when only a few
analysts cover the stock: with N analysts, confidence = min(1, N / full_coverage).
Stocks below min_analysts are not ranked, unless allow_uncovered is on: then
their analyst components are neutral (50) and the RSI decides (basis "RSI בלבד").

Total = weighted average of the components (weights are configurable).
"""
from __future__ import annotations

from dataclasses import dataclass

import numpy as np
import pandas as pd


@dataclass
class Weights:
    upside: float = 40
    rating: float = 35
    rsi: float = 25
    full_coverage: int = 10   # analysts needed for full confidence
    min_analysts: int = 3     # fewer than this -> stock is not ranked
    allow_uncovered: bool = False  # rank stocks without analyst coverage on RSI alone


def _num(x) -> float:
    try:
        v = float(x)
        return v if np.isfinite(v) else np.nan
    except (TypeError, ValueError):
        return np.nan


def upside_score(upside: float) -> float:
    if np.isnan(upside):
        return np.nan
    return float(np.clip((upside + 0.20) / 0.60, 0, 1) * 100)


def rating_score(rec_mean: float) -> float:
    if np.isnan(rec_mean):
        return np.nan
    return float(np.clip((5 - rec_mean) / 4, 0, 1) * 100)


def rsi_score(r: float) -> float:
    if np.isnan(r):
        return np.nan
    if r <= 30:
        return 100.0
    if r <= 70:
        return 100 - (r - 30) / 40 * 70
    return float(max(0.0, 30 - (r - 70) / 15 * 30))


def rsi_zone(r: float) -> str:
    if np.isnan(r):
        return ""
    if r < 30:
        return "מכירת יתר"
    if r > 70:
        return "קניית יתר"
    return "נייטרלי"


def score(df: pd.DataFrame, w: Weights | None = None) -> pd.DataFrame:
    """Add score columns and ranks. Returns a new DataFrame sorted by score."""
    w = w or Weights()
    df = df.copy()
    price = df["price"].map(_num)
    target = df["target_mean"].map(_num)
    rec = df["rec_mean"].map(_num)
    n = df["analysts"].map(_num).fillna(0)
    r = df["rsi"].map(_num)

    df["upside"] = target / price - 1
    conf = np.clip(n / max(w.full_coverage, 1), 0, 1)
    df["s_upside"] = 50 + (df["upside"].map(upside_score) - 50) * conf
    df["s_rating"] = 50 + (rec.map(rating_score) - 50) * conf
    df["s_rsi"] = r.map(rsi_score)
    df["rsi_zone"] = r.map(rsi_zone)

    covered = (n >= w.min_analysts) & df["upside"].notna()
    if w.allow_uncovered:
        # Not enough analysts: their part is neutral (50), so RSI decides
        df.loc[~covered, ["s_upside", "s_rating"]] = 50.0

    parts = [("s_upside", w.upside), ("s_rating", w.rating), ("s_rsi", w.rsi)]
    num = sum(df[c].fillna(0) * wt for c, wt in parts)
    den = sum(df[c].notna() * wt for c, wt in parts)
    df["score"] = (num / den.replace(0, np.nan)).round(1)

    eligible = covered | (w.allow_uncovered & df["s_rsi"].notna())
    eligible &= df["score"].notna()
    df.loc[~eligible, "score"] = np.nan
    df["basis"] = np.where(~eligible, "", np.where(covered, "אנליסטים + RSI", "RSI בלבד"))
    df["rank"] = df["score"].rank(ascending=False, method="min")
    df["sector_rank"] = df.groupby("sector")["score"].rank(ascending=False, method="min")
    df["signal"] = df["score"].map(signal)
    return df.sort_values(["score", "ticker"], ascending=[False, True], na_position="last").reset_index(drop=True)


def signal(s: float) -> str:
    if pd.isna(s):
        return "אין מספיק נתונים"
    if s >= 75:
        return "קנייה חזקה"
    if s >= 60:
        return "קנייה"
    if s >= 45:
        return "החזק"
    if s >= 30:
        return "חלש"
    return "הימנע"


def sector_summary(scored: pd.DataFrame) -> pd.DataFrame:
    """One row per sector: average score, median upside, average RSI, best stock."""
    ok = scored.dropna(subset=["score"])
    if ok.empty:
        return pd.DataFrame(columns=["sector", "stocks", "avg_score", "median_upside", "avg_rsi", "oversold", "top_pick"])
    g = ok.groupby("sector")
    out = pd.DataFrame({
        "stocks": g.size(),
        "avg_score": g["score"].mean().round(1),
        "median_upside": g["upside"].median(),
        "avg_rsi": g["rsi"].mean().round(1),
        "oversold": g["rsi"].apply(lambda s: int((s < 30).sum())),
        "top_pick": g.apply(lambda x: x.loc[x["score"].idxmax(), "ticker"], include_groups=False),
    }).reset_index()
    return out.sort_values("avg_score", ascending=False).reset_index(drop=True)
