# Ward Tax Desk

A demo website that shows how a household could pay house tax online in four steps:
find the property, review dues, pay, get a receipt. Built for the Community Project
(1BCP308), topic 21, "House tax collection through digital media".

**This is a demo.** All names, property IDs, amounts and receipts are sample data. No real payment is made.

Live site: https://bhavyabn2609-droid.github.io/Ward-tax-desk/

## Features
- Five languages: English, Kannada, Hindi, Telugu, Malayalam
- Trial timer and tap counter, with each trial logged to a Google Sheet
- Downloadable receipt (PNG) and print / save as PDF
- FAQ in all five languages
- Office view: collection status of 120 sample households, search, filter and reminder message
- Phone-first layout with light and dark themes

## Files
| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `style.css` | All styling |
| `app.js` | Main logic: translations, sample data, payment flow, trial logging |
| `faq.js` | FAQ text and button labels in five languages |
| `receipt.js` | Receipt download and print |
| `tools/analyze_survey.py` | Cleans the survey CSV exports and prints the results for the report |

## Analysing the survey
Download the Before, After and Trials tabs of the Google Sheet as CSV, then run:

    python tools/analyze_survey.py --before Before.csv --after After.csv --trials Trials.csv

Only the Python standard library is needed.

**Privacy:** the survey exports contain email addresses. Do not upload them to this repository
(`.gitignore` already blocks `*.csv` and `*.xlsx`).
