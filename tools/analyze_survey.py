#!/usr/bin/env python3
"""Ward Tax Desk: survey results from Google Sheet CSV exports.

Usage:
    python analyze_survey.py --before Before.csv --after After.csv --trials Trials.csv

In Google Sheets: open each tab, File > Download > Comma separated values (.csv).
Only the Python standard library is used. No install needed.

What it does that the Excel workbook does not:
  * cleans household codes (032, H045, "Household code H35", B07 -> H32, H45, H35, H07)
  * drops rows with no usable household code (test and junk rows)
  * keeps ONE row per household in each form (the first one), so duplicates do not inflate counts
  * compares Before and After for the SAME households only
  * prints the median time per payment method
"""
import argparse
import csv
import re
import statistics as st
import sys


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


def pct(n, d):
    return "%5.1f%%  (%d of %d)" % (100.0 * n / d, n, d) if d else "n/a"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--before", required=True)
    ap.add_argument("--after", required=True)
    ap.add_argument("--trials", required=True)
    a = ap.parse_args()

    bh, *brows = read_csv(a.before)
    ah, *arows = read_csv(a.after)
    th, *trows = read_csv(a.trials)
    brows = [r for r in brows if any(c.strip() for c in r)]
    arows = [r for r in arows if any(c.strip() for c in r)]

    b_code, b_online, b_pid, b_would = (find_col(bh, 2, "household code"), find_col(bh, 6, "knew online"),
                                        find_col(bh, 7, "knew property ID"), find_col(bh, 11, "would pay online"))
    a_code, a_online, a_pid, a_ease, a_use = (find_col(ah, 1, "household code"), find_col(ah, 4, "know online"),
                                              find_col(ah, 5, "know property ID"), find_col(ah, 6, "ease"),
                                              find_col(ah, 7, "use next time"))

    before, bn, bd = first_per_household(brows, b_code)
    after, an, ad = first_per_household(arows, a_code)
    both = sorted(set(before) & set(after))

    print("== Responses ==")
    print("Before: %d rows -> %d households (dropped %d without a code, %d duplicates)" % (len(brows), len(before), bn, bd))
    print("After : %d rows -> %d households (dropped %d without a code, %d duplicates)" % (len(arows), len(after), an, ad))
    print("Households in both forms: %d" % len(both))

    def share(rows, idx):
        vals = [r[idx] for r in rows.values() if len(r) > idx and r[idx].strip()]
        return pct(sum(is_yes(v) for v in vals), len(vals))

    print("\n== All respondents, one row per household ==")
    print("Knew online payment before : " + share(before, b_online))
    print("Know online payment after  : " + share(after, a_online))
    print("Knew property ID before    : " + share(before, b_pid))
    print("Know property ID after     : " + share(after, a_pid))
    print("Would pay online (before)  : " + share(before, b_would))
    print("Would use website (after)  : " + share(after, a_use))
    eases = []
    for r in after.values():
        try:
            eases.append(float(r[a_ease]))
        except (ValueError, IndexError):
            pass
    if eases:
        print("Average ease (1 to 5)      : %.2f  (n=%d)" % (st.mean(eases), len(eases)))

    print("\n== Same households only (n=%d): the fair before/after comparison ==" % len(both))
    for name, bi, ai in (("Online payment", b_online, a_online), ("Property ID", b_pid, a_pid)):
        bb = [is_yes(before[k][bi]) for k in both]
        aa = [is_yes(after[k][ai]) for k in both]
        gained = sum(1 for x, y in zip(bb, aa) if y and not x)
        lost = sum(1 for x, y in zip(bb, aa) if x and not y)
        print("%-15s before %2d -> after %2d   (gained %d, lost %d)" % (name, sum(bb), sum(aa), gained, lost))

    secs, taps, by_method = [], [], {}
    sec_i, tap_i, meth_i = 2, 3, 5
    for r in trows:
        try:
            s, t = float(r[sec_i]), float(r[tap_i])
        except (ValueError, IndexError):
            continue
        secs.append(s)
        taps.append(t)
        by_method.setdefault(r[meth_i].strip().upper() if len(r) > meth_i else "?", []).append(s)
    print("\n== Website trials ==")
    if secs:
        print("Trials: %d   median %.0f s   mean %.1f s   fastest %.0f s   slowest %.0f s" % (
            len(secs), st.median(secs), st.mean(secs), min(secs), max(secs)))
        print("Average taps: %.1f" % st.mean(taps))
        for m, v in sorted(by_method.items()):
            print("  %-5s n=%2d  median %.1f s" % (m, len(v), st.median(v)))
    else:
        print("No trials found.")


if __name__ == "__main__":
    main()

