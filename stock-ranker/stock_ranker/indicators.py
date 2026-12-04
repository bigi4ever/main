"""Technical indicators."""
from __future__ import annotations

import numpy as np
import pandas as pd


def rsi(close: pd.Series, period: int = 14) -> pd.Series:
    """Wilder's RSI, as shown by TradingView, StockCharts, etc.

    The first average gain/loss is a simple average of the first `period`
    changes; after that each average is smoothed: avg = (prev * (period-1) + x) / period.
    """
    close = close.dropna().astype(float)
    out = pd.Series(np.nan, index=close.index)
    if len(close) <= period:
        return out
    delta = np.diff(close.to_numpy())
    gain, loss = np.clip(delta, 0, None), np.clip(-delta, 0, None)
    ag, al = gain[:period].mean(), loss[:period].mean()
    vals = np.empty(len(delta) - period + 1)
    vals[0] = _rsi_value(ag, al)
    for i in range(period, len(delta)):
        ag = (ag * (period - 1) + gain[i]) / period
        al = (al * (period - 1) + loss[i]) / period
        vals[i - period + 1] = _rsi_value(ag, al)
    out.iloc[period:] = vals
    return out


def _rsi_value(avg_gain: float, avg_loss: float) -> float:
    if avg_loss == 0:
        return 50.0 if avg_gain == 0 else 100.0
    return 100 - 100 / (1 + avg_gain / avg_loss)


def last_rsi(close: pd.Series, period: int = 14) -> float | None:
    s = rsi(close, period).dropna()
    return float(s.iloc[-1]) if len(s) else None
