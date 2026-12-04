"""Hebrew column names and Excel / CSV export."""
from __future__ import annotations

from pathlib import Path

import pandas as pd

from .universe import sector_label

STOCK_COLUMNS = {
    "rank": "דירוג",
    "ticker": "סימול",
    "name": "חברה",
    "market": "בורסה",
    "sector": "סקטור",
    "sector_rank": "דירוג בסקטור",
    "score": "ציון",
    "signal": "המלצה",
    "price": "מחיר",
    "currency": "מטבע",
    "price_time": "זמן השער",
    "target_mean": "יעד ממוצע",
    "upside": "אפסייד",
    "rec_mean": "קונצנזוס (1-5)",
    "analysts": "אנליסטים",
    "rsi": "RSI",
    "rsi_zone": "מצב RSI",
    "basis": "בסיס הציון",
    "change_1m": "שינוי חודשי",
    "s_upside": "ציון אפסייד",
    "s_rating": "ציון אנליסטים",
    "s_rsi": "ציון RSI",
    "error": "שגיאה",
}

SECTOR_COLUMNS = {
    "sector": "סקטור",
    "stocks": "מניות",
    "avg_score": "ציון ממוצע",
    "median_upside": "אפסייד חציוני",
    "avg_rsi": "RSI ממוצע",
    "oversold": "במכירת יתר",
    "top_pick": "המניה המובילה",
}

CURRENCY = {"ILS": "₪", "USD": "$"}

PCT_COLS = {"upside", "change_1m", "median_upside"}


def to_hebrew(df: pd.DataFrame, columns: dict[str, str]) -> pd.DataFrame:
    out = df[[c for c in columns if c in df.columns]].copy()
    if "sector" in out:
        out["sector"] = out["sector"].map(sector_label)
    if "currency" in out:
        out["currency"] = out["currency"].map(lambda c: CURRENCY.get(c, c))
    return out.rename(columns=columns)


def export(scored: pd.DataFrame, sectors: pd.DataFrame, path: str | Path) -> Path:
    path = Path(path)
    if path.suffix.lower() == ".csv":
        to_hebrew(scored, STOCK_COLUMNS).to_csv(path, index=False, encoding="utf-8-sig")
        return path

    with pd.ExcelWriter(path, engine="openpyxl") as xw:
        for name, df, cols in (("דירוג מניות", scored, STOCK_COLUMNS), ("סקטורים", sectors, SECTOR_COLUMNS)):
            to_hebrew(df, cols).to_excel(xw, sheet_name=name, index=False)
            ws = xw.sheets[name]
            ws.sheet_view.rightToLeft = True
            ws.freeze_panes = "A2"
            heb = list(cols)
            present = [c for c in heb if c in df.columns]
            for idx, col in enumerate(present, start=1):
                letter = ws.cell(row=1, column=idx).column_letter
                ws.column_dimensions[letter].width = 28 if col in ("name", "sector") else 13
                fmt = "0.0%" if col in PCT_COLS else ("0.00" if col in ("price", "target_mean", "rec_mean") else ("0.0" if col.startswith(("s_", "rsi", "avg")) or col == "score" else None))
                if fmt:
                    for row in ws.iter_rows(min_row=2, min_col=idx, max_col=idx):
                        row[0].number_format = fmt
    return path
