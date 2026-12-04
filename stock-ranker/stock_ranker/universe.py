"""Which stocks to scan, grouped by sector.

The S&P 500 list is read from Wikipedia (live constituents and GICS sectors).
If that fails (no internet, page changed), a built-in list of large companies
per sector is used instead.
"""
from __future__ import annotations

import io

SP500_URL = "https://en.wikipedia.org/wiki/List_of_S%26P_500_companies"

# Hebrew names for the 11 GICS sectors, used in the UI.
SECTOR_HE = {
    "Information Technology": "טכנולוגיה",
    "Health Care": "בריאות",
    "Financials": "פיננסים",
    "Consumer Discretionary": "צריכה מחזורית",
    "Communication Services": "תקשורת",
    "Industrials": "תעשייה",
    "Consumer Staples": "צריכה בסיסית",
    "Energy": "אנרגיה",
    "Utilities": "תשתיות",
    "Real Estate": 'נדל"ן',
    "Materials": "חומרי גלם",
}

FALLBACK = {
    "Information Technology": ["AAPL", "MSFT", "NVDA", "AVGO", "ORCL", "CRM", "AMD", "ADBE", "CSCO", "ACN", "QCOM", "INTU", "TXN", "AMAT", "MU", "NOW"],
    "Health Care": ["LLY", "UNH", "JNJ", "ABBV", "MRK", "TMO", "ABT", "DHR", "PFE", "AMGN", "ISRG", "BMY", "GILD", "VRTX", "MDT", "CVS"],
    "Financials": ["JPM", "V", "MA", "BAC", "WFC", "GS", "MS", "AXP", "SPGI", "BLK", "C", "SCHW", "PGR", "CB", "MMC", "PYPL"],
    "Consumer Discretionary": ["AMZN", "TSLA", "HD", "MCD", "NKE", "LOW", "BKNG", "SBUX", "TJX", "CMG", "ORLY", "MAR", "GM", "F", "ROST", "ABNB"],
    "Communication Services": ["GOOGL", "META", "NFLX", "DIS", "CMCSA", "T", "VZ", "TMUS", "EA", "TTWO", "CHTR", "WBD", "OMC", "LYV"],
    "Industrials": ["GE", "CAT", "RTX", "HON", "UNP", "BA", "UPS", "DE", "LMT", "ADP", "ETN", "WM", "GD", "NOC", "FDX", "CSX"],
    "Consumer Staples": ["WMT", "PG", "COST", "KO", "PEP", "PM", "MDLZ", "MO", "CL", "TGT", "KMB", "GIS", "KHC", "STZ", "SYY", "HSY"],
    "Energy": ["XOM", "CVX", "COP", "EOG", "SLB", "MPC", "PSX", "OXY", "VLO", "WMB", "KMI", "HAL", "DVN", "BKR", "FANG"],
    "Utilities": ["NEE", "SO", "DUK", "CEG", "SRE", "AEP", "D", "EXC", "XEL", "PEG", "ED", "WEC", "EIX", "PCG"],
    "Real Estate": ["PLD", "AMT", "EQIX", "WELL", "SPG", "PSA", "O", "CCI", "DLR", "VICI", "AVB", "EQR", "CBRE", "IRM"],
    "Materials": ["LIN", "SHW", "APD", "ECL", "FCX", "NEM", "DOW", "DD", "NUE", "PPG", "CTVA", "VMC", "MLM", "ALB"],
}


def sector_label(sector: str) -> str:
    he = SECTOR_HE.get(sector)
    return f"{he} ({sector})" if he else sector


def load_sp500() -> dict[str, list[str]]:
    """Return {sector: [tickers]} for the S&P 500, read live from Wikipedia."""
    import pandas as pd
    import requests

    html = requests.get(SP500_URL, timeout=20, headers={"User-Agent": "Mozilla/5.0 stock-ranker"}).text
    table = pd.read_html(io.StringIO(html), attrs={"id": "constituents"})[0]
    out: dict[str, list[str]] = {}
    for sym, sector in zip(table["Symbol"], table["GICS Sector"]):
        # Yahoo uses '-' where the S&P list uses '.' (BRK.B -> BRK-B)
        out.setdefault(sector, []).append(str(sym).replace(".", "-"))
    return out


def get_universe(source: str = "sp500") -> tuple[dict[str, list[str]], str]:
    """Return ({sector: tickers}, description of where the list came from)."""
    if source == "sp500":
        try:
            u = load_sp500()
            if sum(len(v) for v in u.values()) > 400:
                return u, "S&P 500 (Wikipedia)"
        except Exception:
            pass
    return {k: list(v) for k, v in FALLBACK.items()}, "רשימה מובנית (מניות גדולות)"


YAHOO_TO_GICS = {
    "Technology": "Information Technology", "Healthcare": "Health Care",
    "Financial Services": "Financials", "Consumer Cyclical": "Consumer Discretionary",
    "Consumer Defensive": "Consumer Staples", "Basic Materials": "Materials",
}


def gics_from_yahoo(yahoo_sector: str | None) -> str | None:
    """Yahoo's sector names differ a bit from GICS; map them."""
    if not yahoo_sector or yahoo_sector != yahoo_sector:
        return None
    return YAHOO_TO_GICS.get(yahoo_sector, yahoo_sector)


def assign_real_sectors(raw):
    """For a custom ticker list: replace the placeholder sector with Yahoo's."""
    if "yahoo_sector" in raw:
        raw["sector"] = [gics_from_yahoo(y) or s for y, s in zip(raw["yahoo_sector"], raw["sector"])]
    return raw
