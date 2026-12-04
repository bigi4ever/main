"""Command line: python -m stock_ranker --cli [options]"""
from __future__ import annotations

import argparse
import sys
from datetime import datetime

from . import data, report, scoring, universe


def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(prog="stock_ranker", description="דירוג מניות לפי תחזיות אנליסטים ו-RSI")
    p.add_argument("--cli", action="store_true", help="הרצה בשורת פקודה במקום חלון")
    p.add_argument("--source", choices=["sp500", "builtin"], default="sp500", help="רשימת המניות לסריקה")
    p.add_argument("--sectors", nargs="*", help='סקטורים לסריקה, למשל "Energy" "Health Care"')
    p.add_argument("--tickers", nargs="*", help="רשימת מניות ספציפית (במקום סקטורים)")
    p.add_argument("--top", type=int, default=25, help="כמה מניות להציג")
    p.add_argument("--rsi-period", type=int, default=14)
    p.add_argument("--w-upside", type=float, default=40, help="משקל אפסייד")
    p.add_argument("--w-rating", type=float, default=35, help="משקל המלצת אנליסטים")
    p.add_argument("--w-rsi", type=float, default=25, help="משקל RSI")
    p.add_argument("--min-analysts", type=int, default=3)
    p.add_argument("--no-cache", action="store_true", help="להוריד הכול מחדש")
    p.add_argument("-o", "--output", help="קובץ פלט (.xlsx או .csv)")
    return p


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    if sys.stdout.encoding and sys.stdout.encoding.lower() != "utf-8":
        try:
            sys.stdout.reconfigure(encoding="utf-8")
        except Exception:
            pass

    if args.tickers:
        uni = {"Custom": [t.upper() for t in args.tickers]}
        src = "רשימה אישית"
    else:
        uni, src = universe.get_universe(args.source)
        if args.sectors:
            wanted = {s.lower() for s in args.sectors}
            uni = {k: v for k, v in uni.items() if k.lower() in wanted}
            if not uni:
                print("לא נמצאו סקטורים כאלה. האפשרויות:", ", ".join(universe.SECTOR_HE))
                return 1
    n = sum(len(v) for v in uni.values())
    print(f"סורק {n} מניות ב-{len(uni)} סקטורים ({src})")

    def progress(done, total, label):
        print(f"\r  {done}/{total}  {label:<10}", end="", flush=True)

    raw = data.collect(uni, rsi_period=args.rsi_period, cache_hours=0 if args.no_cache else 12, progress=progress)
    print()
    if args.tickers:
        raw = universe.assign_real_sectors(raw)
    w = scoring.Weights(upside=args.w_upside, rating=args.w_rating, rsi=args.w_rsi, min_analysts=args.min_analysts)
    scored = scoring.score(raw, w)
    sectors = scoring.sector_summary(scored)

    print("\n=== סקטורים ===")
    for _, r in sectors.iterrows():
        print(f"  {r['avg_score']:5.1f}  {universe.sector_label(r['sector']):<40} מובילה: {r['top_pick']}")

    print(f"\n=== {args.top} המניות המובילות ===")
    print(f"  {'#':>3} {'סימול':<7} {'ציון':>5} {'אפסייד':>7} {'קונצנזוס':>8} {'RSI':>5}  המלצה")
    for _, r in scored.head(args.top).iterrows():
        if r["score"] != r["score"]:
            break
        print(f"  {int(r['rank']):>3} {r['ticker']:<7} {r['score']:5.1f} {r['upside']:7.1%} {r['rec_mean']:8.2f} {r['rsi']:5.1f}  {r['signal']}")

    out = args.output or f"stock_ranking_{datetime.now():%Y%m%d_%H%M}.xlsx"
    report.export(scored, sectors, out)
    print(f"\nהדוח המלא נשמר ב: {out}")
    return 0
