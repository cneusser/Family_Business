# Foundations of Family Business: lecture website

Companion site for the lecture at the University of Siegen, Chair of Family Business & Entrepreneurial Orientation (FBEO), winter semester 2026/2027.
Target address: https://cneusser.github.io/Family_Business/

## Structure
| Page | Purpose |
|---|---|
| `index.html` | Start page with three entries: Contents, Polls, Live quiz |
| `contents.html` | Lecture slides (PDF, offered from the release time on), self-test, deep dives, sources |
| `polls.html` | Overview of all polls in the order of the lecture |
| `poll.html?id=…` | One poll (`hook`, `own`, `vw`, `bakery`, `crit`, `m1`, `m2`, `close`); with `&present` the live result for the screen |
| `cloud.html` | Word cloud; with `?present` the live cloud for the screen |
| `live-quiz.html` | Live quiz for the students' phones (room code, nickname) |
| `live-admin.html` | Live quiz host page for the screen (start game, lobby, questions, ranking, podium) |
| `quiz.html` | Self-test with the same ten questions, at one's own pace; `?present` shows the class statistics |
| `firebase-config.js` | Firebase configuration (same project and technique as the Osnabrück live quiz) |
| `config.js` | Site address, release time of the slides, path of the PDF |
| `live.js`, `site.js`, `fbeo.css` | Shared logic, header and footer, layout |
| `brand/`, `logos/`, `downloads/` | Logos of university and chair, logos of the opening slide, lecture PDF |

The pages carry no QR codes. Students reach every poll with the QR code on the slide.
The only exception is the lobby of the live quiz: the room code is new for every game, so the host page shows a QR code that already contains it.

## 1. Publish on GitHub Pages
1. Create a public repository `Family_Business` in the account `cneusser`.
2. Upload all files and folders to the root of the branch `main`.
3. Settings, Pages: Source "Deploy from a branch", Branch `main`, folder `/ (root)`, Save.

## 2. Firebase
The site uses the Realtime Database of the existing project `osnabrueck-quiz`.
- Before the lecture: Firebase console, Realtime Database, Rules: set `.read` and `.write` to `true` and publish.
- After the lecture: lock the rules again or delete the data (`rooms/`, which also holds the polls under `rooms/FBPOLLS/`).
- Test: open `live-admin.html`; the page must show "Connected to the database". Start a game and join with a phone.
- Without access to the database the polls fall back to demo mode (answers counted on the presenting device only); the live quiz shows an error message.

## 3. Lecture slides (PDF)
- `config.js` holds the release time: `release: '2026-12-09T12:00:00+01:00'`. Before that moment the Contents page shows "Not yet available".
- This is a display rule in the browser, not a lock: the file is already in the repository and can be opened by anyone who knows its address.
  If the slides must not be accessible before the lecture, upload `downloads/Foundations_of_Family_Business_Lecture.pdf` only afterwards.
- The PDF in this folder was exported automatically. For the exact look of your fonts, export the deck from PowerPoint under the same file name.

## 4. In the lecture
| Slide | Element | Screen |
|---|---|---|
| 2 | Logo vote | `poll.html?id=hook&present` |
| 6 | Work for which firm? | `poll.html?id=own&present` |
| 15 | Word cloud, then Volkswagen and the bakery | `cloud.html?present`, `poll.html?id=vw&present`, `poll.html?id=bakery&present` |
| 17 | Which criterion? | `poll.html?id=crit&present` |
| 29 | Two myths | `poll.html?id=m1&present`, `poll.html?id=m2&present` |
| 40 | Live quiz | `live-admin.html` |
| 42 | Closing question | `poll.html?id=close&present` |

Reset every poll before the lecture ("Reset" twice in the presenter view).

## Data protection
No real names, no e-mail addresses, no cookies. Polls store a random id per browser together with the answer; the live quiz stores the chosen nickname and the answers.
The data are stored in a Google Firebase database (region europe-west1). Check whether this fits the rules of the university.

## Tested
Live quiz, polls and word cloud were run through with a local stand-in for Firebase (host, three players, ten questions). The connection to the real database could not be tested during development.

Teaching material, working version. Verify all figures against the original sources before use.
