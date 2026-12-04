"""Desktop window (tkinter, ships with Python - nothing extra to install)."""
from __future__ import annotations

import queue
import sys
import threading
import tkinter as tk
import webbrowser
from datetime import datetime
from tkinter import filedialog, messagebox, ttk

import pandas as pd

from . import data, report, scoring, universe

ALL = "כל הסקטורים"
AUTO_MINUTES = 15


def _when(v) -> str:
    """Price time: HH:MM if today, else day/month."""
    if v is None or (isinstance(v, float) and v != v) or v is pd.NaT:
        return "-"
    ts = pd.Timestamp(v)
    return ts.strftime("%H:%M") if ts.date() == datetime.now().date() else ts.strftime("%d/%m")


def _make_rtl():
    """Windows draws Hebrew right-to-left by itself. Tk on Linux/Mac does not,
    so there we reorder the text with python-bidi (if installed)."""
    if sys.platform.startswith("win"):
        return lambda s: s
    try:
        try:
            from bidi import get_display
        except ImportError:
            from bidi.algorithm import get_display
    except ImportError:
        return lambda s: s
    mirror = str.maketrans("()[]{}<>", ")(][}{><")
    # some python-bidi versions skip bracket mirroring; detect once and fix
    needs_mirror = get_display("\u05d0(\u05d1)", base_dir="R") == ")\u05d1(\u05d0"

    def rtl(s):
        if not isinstance(s, str) or not any("\u0590" <= ch <= "\u05ff" for ch in s):
            return s
        out = get_display(s, base_dir="R")
        return out.translate(mirror) if needs_mirror else out

    return rtl


T = _make_rtl()

STOCK_VIEW = [  # (column, width, formatter)
    ("rank", 45, lambda v: f"{int(v)}" if pd.notna(v) else "-"),
    ("ticker", 85, str),
    ("name", 125, str),
    ("market", 50, str),
    ("sector", 105, lambda v: universe.SECTOR_HE.get(v, v)),
    ("score", 50, lambda v: f"{v:.1f}" if pd.notna(v) else "-"),
    ("signal", 85, str),
    ("price", 70, lambda v: f"{v:,.2f}" if pd.notna(v) else "-"),
    ("price_time", 55, lambda v: _when(v)),
    ("currency", 40, lambda v: report.CURRENCY.get(v, v) if isinstance(v, str) else "-"),
    ("target_mean", 75, lambda v: f"{v:,.2f}" if pd.notna(v) else "-"),
    ("upside", 65, lambda v: f"{v:+.1%}" if pd.notna(v) else "-"),
    ("rec_mean", 90, lambda v: f"{v:.2f}" if pd.notna(v) else "-"),
    ("analysts", 65, lambda v: f"{int(v)}" if pd.notna(v) else "-"),
    ("rsi", 45, lambda v: f"{v:.1f}" if pd.notna(v) else "-"),
    ("rsi_zone", 75, lambda v: v or "-"),
    ("basis", 100, lambda v: v or "-"),
    ("change_1m", 70, lambda v: f"{v:+.1%}" if pd.notna(v) else "-"),
]

SECTOR_VIEW = [
    ("sector", 230, universe.sector_label),
    ("stocks", 60, str),
    ("avg_score", 90, lambda v: f"{v:.1f}"),
    ("median_upside", 110, lambda v: f"{v:+.1%}" if pd.notna(v) else "-"),
    ("avg_rsi", 90, lambda v: f"{v:.1f}" if pd.notna(v) else "-"),
    ("oversold", 90, str),
    ("top_pick", 110, str),
]


class App(tk.Tk):
    def __init__(self):
        super().__init__()
        self.title(T("דירוג מניות: אנליסטים + RSI"))
        self.geometry("1350x760")
        self.raw: pd.DataFrame | None = None
        self.scored: pd.DataFrame | None = None
        self.sectors: pd.DataFrame | None = None
        self.q: queue.Queue = queue.Queue()
        self.sort_state: tuple[str, bool] = ("rank", True)
        self._silent = False
        self._build()

    # ---------- layout ----------
    def _build(self):
        style = ttk.Style(self)
        if "clam" in style.theme_names():
            style.theme_use("clam")
        style.configure("Treeview", rowheight=24)
        style.configure("Big.TButton", font=("Segoe UI", 11, "bold"), padding=6)

        top = ttk.Frame(self, padding=8)
        top.pack(fill="x")

        # Sectors (right side, since the UI is Hebrew)
        sec = ttk.LabelFrame(top, text=T("סקטורים לסריקה"), padding=6)
        sec.pack(side="right", fill="y")
        self.sector_vars: dict[str, tk.BooleanVar] = {}
        for i, (en, he) in enumerate(universe.SECTOR_HE.items()):
            v = tk.BooleanVar(value=True)
            self.sector_vars[en] = v
            ttk.Checkbutton(sec, text=T(he), variable=v).grid(row=i % 6, column=1 - i // 6, sticky="e", padx=4)
        btns = ttk.Frame(sec)
        btns.grid(row=6, column=0, columnspan=2, pady=(4, 0))
        ttk.Button(btns, text=T("הכול"), command=lambda: self._all_sectors(True)).pack(side="right", padx=2)
        ttk.Button(btns, text=T("כלום"), command=lambda: self._all_sectors(False)).pack(side="right", padx=2)

        # Source + weights
        cfg = ttk.LabelFrame(top, text=T("הגדרות"), padding=6)
        cfg.pack(side="right", fill="y", padx=8)
        self.source = tk.StringVar(value="sp500")
        ttk.Radiobutton(cfg, text=T('ארה"ב: כל S&P 500'), value="sp500", variable=self.source).grid(row=0, column=1, sticky="e")
        ttk.Radiobutton(cfg, text=T('ארה"ב: מניות גדולות (מהיר)'), value="builtin", variable=self.source).grid(row=1, column=1, sticky="e")
        ttk.Radiobutton(cfg, text=T('בלי מניות ארה"ב'), value="none", variable=self.source).grid(row=2, column=1, sticky="e")
        self.tase = tk.BooleanVar(value=True)
        n_tase = sum(map(len, universe.load_tase()[0].values()))
        ttk.Checkbutton(cfg, text=T(f'בורסת תל אביב ({n_tase} מניות)'), variable=self.tase).grid(row=3, column=1, sticky="e", pady=(2, 4))
        ttk.Label(cfg, text=T("מניות ספציפיות:")).grid(row=4, column=1, sticky="e")
        self.tickers_entry = ttk.Entry(cfg, width=26)
        self.tickers_entry.grid(row=5, column=0, columnspan=2, sticky="we")
        ttk.Label(cfg, text=T("(למשל: NVDA TEVA.TA LUMI.TA, ריק = לפי סקטורים)"), foreground="#666").grid(row=6, column=0, columnspan=2, sticky="e")

        wts = ttk.LabelFrame(top, text=T("משקלים בציון"), padding=6)
        wts.pack(side="right", fill="y")
        self.w_upside = tk.IntVar(value=40)
        self.w_rating = tk.IntVar(value=35)
        self.w_rsi = tk.IntVar(value=25)
        self.min_analysts = tk.IntVar(value=3)
        self.rsi_period = tk.IntVar(value=14)
        for r, (label, var, hi) in enumerate([
            ("אפסייד ליעד", self.w_upside, 100),
            ("המלצת אנליסטים", self.w_rating, 100),
            ("RSI", self.w_rsi, 100),
            ("מינימום אנליסטים", self.min_analysts, 50),
            ("תקופת RSI (ימים)", self.rsi_period, 50),
        ]):
            ttk.Label(wts, text=T(label)).grid(row=r, column=1, sticky="e", padx=4)
            ttk.Spinbox(wts, from_=0 if hi == 100 else 1, to=hi, textvariable=var, width=5).grid(row=r, column=0)
        self.allow_uncovered = tk.BooleanVar(value=False)
        ttk.Checkbutton(wts, text=T("לדרג גם בלי אנליסטים (RSI בלבד)"), variable=self.allow_uncovered,
                        command=self.rescore).grid(row=5, column=0, columnspan=2, sticky="e", pady=(4, 0))

        # Actions
        act = ttk.Frame(top, padding=6)
        act.pack(side="right", fill="both", expand=True)
        self.scan_btn = ttk.Button(act, text=T("סרוק ודרג"), style="Big.TButton", command=self.start_scan)
        self.scan_btn.pack(fill="x", pady=2)
        self.refresh_btn = ttk.Button(act, text=T("רענן שערים עכשיו (F5)"), command=self.refresh_prices)
        self.refresh_btn.pack(fill="x", pady=2)
        self.bind_all("<F5>", lambda e: self.refresh_prices())
        ttk.Button(act, text=T("חשב ציון מחדש (בלי להוריד)"), command=self.rescore).pack(fill="x", pady=2)
        ttk.Button(act, text=T("ייצוא לאקסל"), command=self.export).pack(fill="x", pady=2)
        self.fresh = tk.BooleanVar(value=False)
        ttk.Checkbutton(act, text=T("להוריד מחדש גם נתוני אנליסטים"), variable=self.fresh).pack(anchor="e")
        self.auto = tk.BooleanVar(value=False)
        self._auto_job = None
        ttk.Checkbutton(act, text=T(f"רענון שערים אוטומטי כל {AUTO_MINUTES} דקות"), variable=self.auto,
                        command=self._schedule_auto).pack(anchor="e")
        self.progress = ttk.Progressbar(act, mode="determinate")
        self.progress.pack(fill="x", pady=(8, 2))
        self.status = tk.StringVar(value=T("בחרו סקטורים ולחצו 'סרוק ודרג'"))
        ttk.Label(act, textvariable=self.status, anchor="e", wraplength=330).pack(fill="x")

        # Results
        nb = ttk.Notebook(self)
        nb.pack(fill="both", expand=True, padx=8, pady=(0, 8))

        f1 = ttk.Frame(nb)
        nb.add(f1, text=T("  דירוג מניות  "))
        bar = ttk.Frame(f1)
        bar.pack(fill="x", pady=4)
        self.filter_sector = tk.StringVar(value=T(ALL))
        self.filter_box = ttk.Combobox(bar, textvariable=self.filter_sector, values=[T(ALL)], state="readonly", width=34)
        self.filter_box.pack(side="right", padx=4)
        self.filter_box.bind("<<ComboboxSelected>>", lambda e: self.fill_stocks())
        ttk.Label(bar, text=T("סקטור:")).pack(side="right")
        self.filter_market = tk.StringVar(value=T("הכול"))
        mbox = ttk.Combobox(bar, textvariable=self.filter_market, state="readonly", width=8,
                            values=[T("הכול"), T('ארה"ב'), T('ת"א')])
        mbox.pack(side="right", padx=(4, 14))
        mbox.bind("<<ComboboxSelected>>", lambda e: self.fill_stocks())
        ttk.Label(bar, text=T("בורסה:")).pack(side="right")
        self.only_ranked = tk.BooleanVar(value=True)
        ttk.Checkbutton(bar, text=T("רק מניות עם ציון"), variable=self.only_ranked, command=self.fill_stocks).pack(side="right", padx=12)
        ttk.Label(bar, text=T("לחיצה כפולה פותחת את המניה ב-Yahoo Finance"), foreground="#666").pack(side="left", padx=4)
        self.stock_tree = self._tree(f1, STOCK_VIEW, report.STOCK_COLUMNS, sortable=True)
        self.stock_tree.bind("<Double-1>", self._open_yahoo)

        f2 = ttk.Frame(nb)
        nb.add(f2, text=T("  סקטורים  "))
        self.sector_tree = self._tree(f2, SECTOR_VIEW, report.SECTOR_COLUMNS)

        f3 = ttk.Frame(nb, padding=12)
        nb.add(f3, text=T("  איך מחושב הציון  "))
        txt = tk.Text(f3, wrap="word", font=("Segoe UI", 11), relief="flat")
        txt.insert("1.0", "\n".join(T(line) for line in HELP_TEXT.splitlines()))
        txt.tag_configure("r", justify="right")
        txt.tag_add("r", "1.0", "end")
        txt.configure(state="disabled")
        txt.pack(fill="both", expand=True)

    def _tree(self, parent, view, names, sortable=False) -> ttk.Treeview:
        frame = ttk.Frame(parent)
        frame.pack(fill="both", expand=True)
        cols = [c for c, _, _ in view]
        tree = ttk.Treeview(frame, columns=cols, show="headings", displaycolumns=cols[::-1])
        for c, width, _ in view:
            cmd = (lambda c=c: self._sort(c)) if sortable else ""
            tree.heading(c, text=T(names.get(c, c)), command=cmd)
            tree.column(c, width=width, anchor="center", stretch=c in ("name", "sector"))
        tree.tag_configure("strong", background="#c8f0c8")
        tree.tag_configure("buy", background="#e6f7e6")
        tree.tag_configure("weak", background="#fde2e2")
        tree.tag_configure("na", foreground="#999")
        tree.tag_configure("stale", foreground="#b00000")
        sb = ttk.Scrollbar(frame, orient="vertical", command=tree.yview)
        tree.configure(yscrollcommand=sb.set)
        sb.pack(side="right", fill="y")
        tree.pack(side="left", fill="both", expand=True)
        return tree

    # ---------- actions ----------
    def _status(self, text: str):
        self.status.set(T(text))

    def _all_sectors(self, on: bool):
        for v in self.sector_vars.values():
            v.set(on)

    def _weights(self) -> scoring.Weights:
        return scoring.Weights(upside=self.w_upside.get(), rating=self.w_rating.get(), rsi=self.w_rsi.get(),
                               min_analysts=self.min_analysts.get(), allow_uncovered=self.allow_uncovered.get())

    def _schedule_auto(self):
        """(Re)arm or cancel the automatic price refresh."""
        if self._auto_job is not None:
            self.after_cancel(self._auto_job)
            self._auto_job = None
        if self.auto.get() and self.raw is not None:
            self._auto_job = self.after(int(AUTO_MINUTES * 60_000), self._auto_scan)

    def _auto_scan(self):
        self._auto_job = None
        if self.auto.get() and str(self.scan_btn["state"]) != "disabled":
            self.refresh_prices(silent=True)

    def refresh_prices(self, silent: bool = False):
        """Fast path: fetch only current prices (+RSI) for the stocks already scanned."""
        if self.raw is None or self.raw.empty:
            if not silent:
                self.start_scan()  # nothing scanned yet: do a full scan
            return
        if str(self.scan_btn["state"]) == "disabled":
            return  # a download is already running
        self._silent = silent
        self.scan_btn.configure(state="disabled")
        self.refresh_btn.configure(state="disabled")
        self.progress.configure(mode="indeterminate")
        self.progress.start(12)
        self._status(f"מרענן שערים של {len(self.raw)} מניות...")
        raw, period = self.raw, self.rsi_period.get()

        def work():
            try:
                self.q.put(("done", data.refresh_prices(raw, period)))
            except Exception as e:
                self.q.put(("error", str(e)))

        threading.Thread(target=work, daemon=True).start()
        self.after(150, self._poll)

    def start_scan(self, silent: bool = False):
        self._silent = silent
        tickers = self.tickers_entry.get().upper().replace(",", " ").split()
        chosen = [s for s, v in self.sector_vars.items() if v.get()]
        if not tickers and (not chosen or (self.source.get() == "none" and not self.tase.get())):
            messagebox.showwarning(T("אין מה לסרוק"), T("בחרו בורסה וסקטור אחד לפחות, או הקלידו מניות"))
            return
        self.scan_btn.configure(state="disabled")
        self.refresh_btn.configure(state="disabled")
        self._status("טוען רשימת מניות...")
        # Prices and RSI are always downloaded fresh; analyst data is reused for 12 hours
        # unless asked otherwise (it changes slowly and is the slow part of a scan).
        fresh_analysts = self.fresh.get() and not silent
        args = (tickers, chosen, self.source.get(), self.tase.get(), self.rsi_period.get(), 0 if fresh_analysts else 12)
        threading.Thread(target=self._scan_worker, args=args, daemon=True).start()
        self.after(150, self._poll)

    def _scan_worker(self, tickers, chosen, source, tase, rsi_period, cache_hours):
        try:
            if tickers:
                uni, src = {"Custom": tickers}, "רשימה אישית"
            else:
                uni, src = universe.get_universe(source, tase=tase)
                uni = {k: v for k, v in uni.items() if k in chosen}
            self.q.put(("status", f"סורק {sum(map(len, uni.values()))} מניות ({src})"))
            raw = data.collect(uni, rsi_period=rsi_period, cache_hours=cache_hours,
                               progress=lambda d, t, l: self.q.put(("progress", d, t, l)))
            if tickers:  # put custom tickers in their real sector
                raw = universe.assign_real_sectors(raw)
            self.q.put(("done", raw))
        except Exception as e:
            self.q.put(("error", str(e)))

    def _end_download(self):
        self.progress.stop()
        self.progress.configure(mode="determinate", value=0)
        self.scan_btn.configure(state="normal")
        self.refresh_btn.configure(state="normal")

    def _poll(self):
        try:
            while True:
                msg = self.q.get_nowait()
                if msg[0] == "status":
                    self._status(msg[1])
                elif msg[0] == "progress":
                    _, d, t, label = msg
                    self.progress.configure(maximum=t, value=d)
                    self._status(f"{d}/{t}  {label}")
                elif msg[0] == "done":
                    self.raw = msg[1]
                    self._end_download()
                    self.rescore()
                    self._schedule_auto()
                    return
                elif msg[0] == "error":
                    self._end_download()
                    self._status("שגיאה")
                    self._schedule_auto()
                    if not self._silent:
                        messagebox.showerror(T("שגיאה בסריקה"), T(msg[1]))
                    return
        except queue.Empty:
            pass
        self.after(150, self._poll)

    def rescore(self):
        if self.raw is None or self.raw.empty:
            if self.raw is not None:
                self._status("אין נתונים. סרקו קודם.")
            return
        self.scored = scoring.score(self.raw, self._weights())
        self.sectors = scoring.sector_summary(self.scored)
        ranked = int(self.scored["score"].notna().sum())
        errors = int(self.raw["error"].notna().sum()) if "error" in self.raw else 0
        msg = f"דורגו {ranked} מתוך {len(self.scored)} מניות  ·  שערים עודכנו ב-{datetime.now():%H:%M:%S}"
        stale = self.raw[self.raw.get("price_stale", False) == True]  # noqa: E712
        stale = stale[stale["error"].isna()] if "error" in stale else stale
        if len(stale):
            names = " ".join(stale["ticker"].head(6))
            msg += f"  ·  אזהרה: השער לא התעדכן ב-{len(stale)} מניות ({names}{' ...' if len(stale) > 6 else ''}). נסו שוב בעוד דקה"
        if errors:
            failed = self.raw.loc[self.raw["error"].notna(), "ticker"].tolist()
            msg += f"  ·  לא נמצאו: {' '.join(failed[:8])}{' ...' if len(failed) > 8 else ''}"
        self._status(msg)
        secs = sorted(self.scored["sector"].unique())
        self.filter_box.configure(values=[T(ALL)] + [T(universe.sector_label(s)) for s in secs])
        self._sector_by_label = {T(universe.sector_label(s)): s for s in secs}
        if not self._silent:  # an automatic refresh keeps the user's sort order
            self.sort_state = ("rank", True)
        self.fill_stocks()
        self.fill_sectors()

    def fill_stocks(self):
        tree = self.stock_tree
        tree.delete(*tree.get_children())
        if self.scored is None:
            return
        df = self.scored
        label = self.filter_sector.get()
        filtered = False
        if label != T(ALL) and label in getattr(self, "_sector_by_label", {}):
            df = df[df["sector"] == self._sector_by_label[label]]
            filtered = True
        market = self.filter_market.get()
        if market != T("הכול"):
            df = df[df["market"].map(T) == market]
            filtered = True
        if filtered:  # rank within what is shown
            df = df.assign(rank=df["score"].rank(ascending=False, method="min"))
        if self.only_ranked.get():
            df = df[df["score"].notna()]
        col, asc = self.sort_state
        df = df.sort_values(col, ascending=asc, na_position="last", key=lambda s: s.astype(str).str.lower() if s.dtype == object else s)
        for _, r in df.iterrows():
            s = r["score"]
            if r.get("price_stale") is True:
                tree.insert("", "end", values=[T(fmt(r[c])) for c, _, fmt in STOCK_VIEW], tags=("stale",))
                continue
            tag = "na" if pd.isna(s) else "strong" if s >= 75 else "buy" if s >= 60 else "weak" if s < 30 else ""
            tree.insert("", "end", values=[T(fmt(r[c])) for c, _, fmt in STOCK_VIEW], tags=(tag,))

    def fill_sectors(self):
        tree = self.sector_tree
        tree.delete(*tree.get_children())
        for _, r in self.sectors.iterrows():
            tree.insert("", "end", values=[T(fmt(r[c])) for c, _, fmt in SECTOR_VIEW])

    def _sort(self, col):
        cur, asc = self.sort_state
        default_asc = col in ("rank", "ticker", "name", "sector", "rec_mean", "rsi")
        self.sort_state = (col, not asc if cur == col else default_asc)
        self.fill_stocks()

    def _open_yahoo(self, _event):
        sel = self.stock_tree.selection()
        if sel:
            ticker = self.stock_tree.item(sel[0], "values")[1]  # values keep logical order
            webbrowser.open(f"https://finance.yahoo.com/quote/{ticker}/analysis")

    def export(self):
        if self.scored is None:
            messagebox.showinfo(T("אין נתונים"), T("סרקו קודם"))
            return
        path = filedialog.asksaveasfilename(
            defaultextension=".xlsx", initialfile=f"stock_ranking_{datetime.now():%Y%m%d_%H%M}.xlsx",
            filetypes=[("Excel", "*.xlsx"), ("CSV", "*.csv")])
        if path:
            report.export(self.scored, self.sectors, path)
            self._status(f"נשמר: {path}")


HELP_TEXT = """הציון (0 עד 100) הוא ממוצע משוקלל של שלושה רכיבים:

1. אפסייד ליעד האנליסטים
המרחק בין המחיר הנוכחי למחיר היעד הממוצע של האנליסטים.
ירידה של 20% ומטה = 0 נקודות, עלייה של 40% ומעלה = 100 נקודות.

2. המלצת האנליסטים (קונצנזוס)
בסולם של Yahoo: 1 = קנייה חזקה, 3 = החזק, 5 = מכירה.
1 = 100 נקודות, 3 = 50 נקודות, 5 = 0 נקודות.

3. RSI (מדד עוצמה יחסית, 14 ימים כברירת מחדל)
RSI נמוך מ-30 (מכירת יתר) נחשב הזדמנות קנייה = 100 נקודות.
בין 30 ל-70 הציון יורד בהדרגה מ-100 ל-30.
מעל 70 (קניית יתר) הציון יורד עד 0 ב-RSI של 85.

תיקון לפי מספר אנליסטים
כשמעט אנליסטים מכסים מניה, התחזית פחות אמינה, ולכן רכיבי האנליסטים נמשכים לכיוון 50 (נייטרלי).
עם 10 אנליסטים ומעלה, הם נספרים במלואם. מניה עם פחות אנליסטים מהמינימום לא מדורגת.

המלצה לפי ציון
75 ומעלה: קנייה חזקה · 60 עד 75: קנייה · 45 עד 60: החזק · 30 עד 45: חלש · מתחת ל-30: הימנע

מניות בורסת תל אביב
הרשימה נמצאת בקובץ tase_stocks.csv שבתיקיית התוכנה, ואפשר להוסיף או להסיר בו מניות.
המחירים מוצגים בשקלים (Yahoo מדווחת באגורות, והתוכנה ממירה).
להרבה מניות בת"א יש מעט אנליסטים ב-Yahoo. כדי לדרג גם אותן, סמנו "לדרג גם בלי אנליסטים":
אז חלק האנליסטים בציון נייטרלי (50) וה-RSI מכריע. בעמודה "בסיס הציון" רואים על מה נשען כל ציון.

מקור הנתונים: Yahoo Finance. השערים וה-RSI מתעדכנים בכל סריקה (ב-Yahoo יש עיכוב של כ-15 עד 20 דקות).
נתוני האנליסטים משתנים לאט, ולכן נשמרים במחשב ל-12 שעות כדי שהסריקה תהיה מהירה.
אפשר לסמן "רענון שערים אוטומטי" כדי שהטבלה תתעדכן לבד.

חשוב: זהו כלי עזר לסינון ומחקר, לא ייעוץ השקעות. תחזיות אנליסטים טועות לעתים קרובות,
ו-RSI נמוך יכול גם להעיד על מניה בירידה מתמשכת. בדקו כל מניה לעומק לפני החלטה.
"""


def main() -> int:
    App().mainloop()
    return 0
