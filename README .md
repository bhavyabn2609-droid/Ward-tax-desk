# Ward Tax Desk

A demo website that shows how a household could pay house tax online in four steps:
find the property, review dues, pay, get a receipt. Built for the Community Project
(1BCP308), topic 21, "House tax collection through digital media".

**This is a demo.** All names, property IDs, amounts and receipts are sample data. No real payment is made.

Live site: https://bhavyabn2609-droid.github.io/Ward-tax-desk/
Survey findings: https://bhavyabn2609-droid.github.io/Ward-tax-desk/findings.html

## What makes it more than a payment form
- **The project's own evidence is in the product.** The top of the site and the findings page use real numbers from the household survey and the timed trials. The findings page has a "counter vs this site" race, charts of every survey answer with the sample size, an honest section on what the trial did not achieve, and a ward savings estimator.
- **Python feeds the site.** `tools/analyze_survey.py` cleans the survey exports and writes `data/findings.json`. The website reads that file, so updating the numbers means re-running one command.
- **Five languages:** English, Kannada, Hindi, Telugu, Malayalam, including the FAQ and the evidence strip.
- **Trial timer and tap counter**, with each trial logged to a Google Sheet.
- **Downloadable receipt** (PNG) and print / save as PDF.
- **Share on WhatsApp** button that writes the message in the chosen language.
- **Installable and works with a weak connection** (manifest and service worker).
- **Office view:** collection status of 120 sample households, search, filter, reminder message.
- Laptop and phone layouts, light and dark themes.

## Files
| File | Purpose |
|---|---|
| `index.html` | Page structure and main logic (translations, sample data, payment flow, trial logging) |
| `style.css` | All styling for the app |
| `faq.js` | FAQ and receipt button labels in five languages; loads `extras.js` |
| `extras.js` | Evidence strip, side panel, WhatsApp share, install button, offline support |
| `receipt.js` | Receipt download and print |
| `findings.html`, `findings.css`, `findings.js` | The survey findings page |
| `data/findings.json` | Anonymous survey totals, written by the Python script |
| `tools/analyze_survey.py` | Cleans the survey CSV exports and prints and exports the results |
| `manifest.webmanifest`, `sw.js`, `icons/` | Install as an app and offline support |

## Updating the findings
Download the Before, After and Trials tabs of the Google Sheet as CSV, then run:

    python tools/analyze_survey.py --before Before.csv --after After.csv --trials Trials.csv --json data/findings.json

Upload the new `data/findings.json`. Only the Python standard library is needed.

**Privacy:** the survey exports contain email addresses. Do not upload them to this repository
(`.gitignore` blocks `*.csv` and `*.xlsx`). `data/findings.json` holds only totals.

## Added helpers (more.js)

- **Find my property ID**: search the sample records by owner name or house number, then tap *Use this ID*. Added because only 9 of 19 surveyed households knew their property ID.
- **Listen**: reads the dues aloud in the chosen language where the phone has that voice.
- **Share receipt on WhatsApp**: a ready message with the receipt number, property ID and amount (demo only).
- **Text size**: three sizes, remembered on the device.
