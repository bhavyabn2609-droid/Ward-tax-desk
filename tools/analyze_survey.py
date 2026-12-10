#!/usr/bin/env python3
"""Ward Tax Desk: survey results from Google Sheet CSV exports.

Usage:
    python analyze_survey.py --before Before.csv --after After.csv --trials Trials.csv
    python analyze_survey.py --before Before.csv --after After.csv --trials Trials.csv --json data/findings.json

In Google Sheets: open each tab, File > Download > Comma separated values (.csv).
Only the Python standard library is needed.

What it does:
  * cleans household codes (032, H045, "Household code H35", B07 -> H32, H45, H35, H07)
  * drops rows with no usable household code (test and junk rows)
  * keeps ONE row per household in each form (the first one), so duplicates do not inflate counts
  * compares Before and After for the SAME households only
  * prints the median time per payment method
  * with --json, writes the anonymous totals that findings.html and the site read (no emails, no names)
"""
import argparse
import csv
import datetime
import json
import re
import statistics as st
import sys

# Q5 answers -> minutes, used only to find the typical counter visit.
# "over 1 hour" is set to 75; the median does not depend on that choice.
BAND_MIN = {"under 15 min": 7.5, "15 to 30 min": 22.5, "30 to 60 min": 45.0, "over 1 hour": 75.0}


def clean_code(text):
    """'Household code H35' -> 'H35', '032' -> 'H32', 'B07' -> 'H07'. None if no number."""
    m = re.search(r"\d+", str(text or ""))
    return "H%02d" % int(m.group()) if m else None


def is_yes(text):
    return str(text or "").strip().lower().startswith("yes")


def read_csv(path):
    with open(path, newline="", encoding="utf-8-sig") as f:
        return list(csv.reader(f))


def find_col(header, number, label):
    """Find a column whose heading starts with the question number, e.g. '6.' or ' 3.'"""
    pat = re.compile(r"^\s*%s\s*\." % number)
    for i, h in enumerate(header):
        if pat.match(h or ""):
            return i
    sys.exit("Could not find question %s (%s) in the header row." % (number, label))


def first_per_household(rows, code_idx):
    kept, dropped_no_code, dropped_dupe = {}, 0, 0
    for r in rows:
        if len(r) <= code_idx:
            continue
        code = clean_code(r[code_idx])
        if code is None:
            dropped_no_code += 1
        elif code in kept:
            dropped_dupe += 1
        else:
            kept[code] = r
    return kept, dropped_no_code, dropped_dupe


def count_values(rows, idx, split=False, norm=lambda s: s):
    out = {}
    for r in rows:
        if len(r) <= idx or not r[idx].strip():
            continue
        parts = r[idx].split(",") if split else [r[idx]]
        for p in parts:
            p = norm(p.strip())
            if p:
                out[p] = out.get(p, 0) + 1
    return dict(sorted(out.items(), key=lambda kv: -kv[1]))


def yes_n(rows, idx):
    vals = [r[idx] for r in rows if len(r) > idx and r[idx].strip()]
    return {"yes": sum(is_yes(v) for v in vals), "n": len(vals)}


def three_way(rows, idx):
    out = {"Yes": 0, "Maybe": 0, "No": 0}
    for r in rows:
        v = r[idx].strip().lower() if len(r) > idx else ""
        for k in out:
            if v.startswith(k.lower()):
                out[k] += 1
    return out


PROBLEMS = [  # keyword groups for the free-text "biggest problem" answers
    ("Travelling to the office", ("travel", "teavel")),
    ("Queues and waiting", ("queue", "wait", "time consuming")),
    ("Server or internet trouble", ("server", "internet")),
    ("Forgetting the due date", ("forgot",)),
    ("Money", ("money",)),
    ("No problem, or not sure", ("nothing", "don't know", "dont know")),
]


def problem_groups(rows, idx):
    answers = [r[idx].strip().lower() for r in rows if len(r) > idx and r[idx].strip()]
    counts = {name: sum(any(k in a for k in kws) for a in answers) for name, kws in PROBLEMS}
    return {k: v for k, v in counts.items() if v}, len(answers)


def compute(before_path, after_path, trials_path):
    bh, *brows = read_csv(before_path)
    ah, *arows = read_csv(after_path)
    th, *trows = read_csv(trials_path)
    brows = [r for r in brows if any(c.strip() for c in r)]
    arows = [r for r in arows if any(c.strip() for c in r)]

    b = {k: find_col(bh, n, k) for k, n in (("code", 2), ("how", 4), ("time", 5), ("online", 6), ("pid", 7),
                                             ("phone", 8), ("upi", 9), ("remind", 10), ("would", 11), ("problem", 12))}
    a = {k: find_col(ah, n, k) for k, n in (("code", 1), ("lang", 3), ("online", 4), ("pid", 5), ("ease", 6), ("use", 7))}

    before, bn, bd = first_per_household(brows, b["code"])
    after, an, ad = first_per_household(arows, a["code"])
    B, A = list(before.values()), list(after.values())
    both = sorted(set(before) & set(after))

    times = count_values(B, b["time"])
    non_online = [r[b["time"]].strip().lower() for r in B if r[b["time"]].strip().lower() in BAND_MIN]
    mids = sorted(BAND_MIN[x] for x in non_online)
    counter = {
        "typical_min": st.median(mids) if mids else None,
        "non_online_n": len(mids),
        "over_30_n": sum(1 for x in non_online if x in ("30 to 60 min", "over 1 hour")),
    }
    problems, problems_n = problem_groups(B, b["problem"])

    eases = []
    for r in A:
        try:
            eases.append(int(float(r[a["ease"]])))
        except (ValueError, IndexError):
            pass

    paired = {"n": len(both)}
    for name, bi, ai in (("online", b["online"], a["online"]), ("pid", b["pid"], a["pid"])):
        bb = [is_yes(before[k][bi]) for k in both]
        aa = [is_yes(after[k][ai]) for k in both]
        paired[name] = {"before": sum(bb), "after": sum(aa),
                        "gained": sum(1 for x, y in zip(bb, aa) if y and not x),
                        "lost": sum(1 for x, y in zip(bb, aa) if x and not y)}

    secs, taps, by_method = [], [], {}
    for r in trows:
        try:
            s, t = float(r[2]), float(r[3])
        except (ValueError, IndexError):
            continue
        secs.append(s)
        taps.append(t)
        by_method.setdefault(r[5].strip() if len(r) > 5 else "?", []).append(s)
    names = {"upi": "UPI", "card": "Card", "nb": "Net banking"}
    trials = {
        "n": len(secs), "seconds": sorted(secs),
        "median": st.median(secs) if secs else None, "mean": round(st.mean(secs), 1) if secs else None,
        "taps_mean": round(st.mean(taps), 1) if taps else None,
        "by_method": {names.get(m.lower(), m): {"n": len(v), "median": st.median(v)} for m, v in by_method.items()},
    }

    return {
        "generated": datetime.date.today().isoformat(),
        "sample": {"before_rows": len(brows), "before_households": len(before), "before_no_code": bn, "before_duplicates": bd,
                   "after_rows": len(arows), "after_households": len(after), "after_no_code": an, "after_duplicates": ad,
                   "both": len(both), "trials": len(secs)},
        "counter": counter,
        "before": {"how_paid": count_values(B, b["how"]), "time": times,
                   "knew_online": yes_n(B, b["online"]), "knew_pid": yes_n(B, b["pid"]),
                   "smartphone": yes_n(B, b["phone"]), "upi": yes_n(B, b["upi"]),
                   "would_pay": three_way(B, b["would"]),
                   "reminders": count_values(B, b["remind"], split=True),
                   "problems": problems, "problems_n": problems_n},
        "after": {"language": count_values(A, a["lang"], norm=lambda s: s.strip().capitalize()),
                  "ease": {str(i): eases.count(i) for i in range(1, 6)},
                  "ease_mean": round(st.mean(eases), 2) if eases else None,
                  "would_use": three_way(A, a["use"]),
                  "know_online": yes_n(A, a["online"]), "know_pid": yes_n(A, a["pid"])},
        "paired": paired,
        "trials": trials,
    }


def pct(n, d):
    return "%5.1f%%  (%d of %d)" % (100.0 * n / d, n, d) if d else "n/a"


def report(d):
    s, b, a, p, t = d["sample"], d["before"], d["after"], d["paired"], d["trials"]
    print("== Responses ==")
    print("Before: %d rows -> %d households (dropped %d without a code, %d duplicates)" % (
        s["before_rows"], s["before_households"], s["before_no_code"], s["before_duplicates"]))
    print("After : %d rows -> %d households (dropped %d without a code, %d duplicates)" % (
        s["after_rows"], s["after_households"], s["after_no_code"], s["after_duplicates"]))
    print("Households in both forms: %d" % s["both"])
    print("\n== All respondents, one row per household ==")
    for label, v in (("Knew online payment before", b["knew_online"]), ("Know online payment after ", a["know_online"]),
                     ("Knew property ID before   ", b["knew_pid"]), ("Know property ID after    ", a["know_pid"])):
        print("%s: %s" % (label, pct(v["yes"], v["n"])))
    wp = b["would_pay"]
    print("Would pay online (before)  : " + pct(wp["Yes"], sum(wp.values())))
    wu = a["would_use"]
    print("Would use website (after)  : " + pct(wu["Yes"], sum(wu.values())))
    if a["ease_mean"]:
        print("Average ease (1 to 5)      : %.2f" % a["ease_mean"])
    c = d["counter"]
    if c["non_online_n"]:
        print("\nCounter visits: %d of %d households that did not pay online said over 30 min (typical %.0f min)" % (
            c["over_30_n"], c["non_online_n"], c["typical_min"]))
    print("\n== Same households only (n=%d): the fair before/after comparison ==" % p["n"])
    for name, key in (("Online payment", "online"), ("Property ID", "pid")):
        v = p[key]
        print("%-15s before %2d -> after %2d   (gained %d, lost %d)" % (name, v["before"], v["after"], v["gained"], v["lost"]))
    print("\n== Website trials ==")
    if t["n"]:
        print("Trials: %d   median %.0f s   mean %.1f s   fastest %.0f s   slowest %.0f s" % (
            t["n"], t["median"], t["mean"], t["seconds"][0], t["seconds"][-1]))
        print("Average taps: %.1f" % t["taps_mean"])
        for m, v in sorted(t["by_method"].items()):
            print("  %-12s n=%2d  median %.1f s" % (m, v["n"], v["median"]))
    else:
        print("No trials found.")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--before", required=True)
    ap.add_argument("--after", required=True)
    ap.add_argument("--trials", required=True)
    ap.add_argument("--json", help="also write anonymous totals to this file, e.g. data/findings.json")
    args = ap.parse_args()
    d = compute(args.before, args.after, args.trials)
    report(d)
    if args.json:
        with open(args.json, "w", encoding="utf-8") as f:
            json.dump(d, f, indent=2, ensure_ascii=False)
        print("\nWrote %s" % args.json)


if __name__ == "__main__":
    main()
