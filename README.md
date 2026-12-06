# Foundations of Family Business: lecture website

Companion site for the lecture at the University of Siegen, winter semester 2026/2027.
Target address: https://cneusser.github.io/Family_Business/

## Files
| File | Purpose |
|---|---|
| `index.html` | Start page: guiding question, learning objectives, overview of all polls with QR codes, deep dives, sources |
| `poll.html` | One page for every poll: `poll.html?id=hook` (logo wall), `own`, `vw`, `bakery`, `crit`, `m1`, `m2`, `close` |
| `cloud.html` | Live word cloud |
| `quiz.html` | Ten questions with instant feedback |
| `config.js` | Address of the live backend (empty = demo mode) |
| `live.js`, `site.css` | Shared logic and layout |
| `logos/`, `qr/` | Logos of the opening slide, QR codes for every page |
| `backend/Code.gs` | Google Apps Script that collects the answers (not served by GitHub Pages, only kept here) |

Every page has two views. Without a parameter it is the page for the students' phones.
With `?present` (or `&present`) it is the presenter view for the beamer: QR code, number of participants, live result, "Resolve", "Reset".

## 1. Publish on GitHub Pages
1. Create a public repository `Family_Business` in the account `cneusser`.
2. Upload all files and folders to the root of the branch `main`.
3. Settings, Pages: Source "Deploy from a branch", Branch `main`, folder `/ (root)`, Save.
4. After one to two minutes the site is online.

## 2. Connect the live backend (about ten minutes, once)
GitHub Pages cannot store votes. Without a backend the site runs in demo mode:
answers are counted only in the browser of the presenting device (tap an answer once per raised hand).
To collect the answers from the students' phones:

1. Create a new Google Sheet (any name).
2. Extensions, Apps Script. Delete the sample code and paste the content of `backend/Code.gs`.
3. Change `ADMIN_KEY` in line 11 to a word of your own. It protects the "Reset" buttons.
4. Deploy, New deployment, type "Web app". Execute as: "Me". Who has access: "Anyone". Deploy and authorise.
5. Copy the web app URL (it ends with `/exec`).
6. Open `config.js`, paste the URL between the quotes of `endpoint`, and upload the file to GitHub again.
7. Test with two phones: open `poll.html?id=hook&present` on the laptop, scan the QR code, select logos, submit.
   The counts must change within about three seconds.

After a change of `Code.gs` choose Deploy, Manage deployments, Edit, Version "New version". The URL stays the same.

## 3. Before each lecture
- Open every presenter view once and press "Reset" twice (enter the admin key).
- Check `config.js`: demo mode shows a yellow notice in the presenter views.

## Data protection
No names, no e-mail addresses, no cookies. Each browser creates a random id that is stored together with the answer,
so that a changed answer replaces the earlier one. The answers are stored in your Google Sheet; the students' browsers
therefore contact a Google server. Check whether this fits the rules of your university; otherwise use the demo mode
or a tool licensed by the university.

## Limits
- Tested with a local stand-in for the backend. The Google Apps Script itself could not be run during development; test it as described above.
- Google limits simultaneous executions (about 30 at the same moment). For a class of up to about 100 this is normally sufficient.

Teaching material, working version. Verify all figures against the original sources before use.
