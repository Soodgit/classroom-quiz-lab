# Classroom Quiz Lab

**Learn by seeing.** A responsive, offline-first classroom quiz prototype with instant visual explanations and actionable teacher-side learning analytics. Designed around common CBSE classroom topics, not an official CBSE product or exhaustive syllabus mapping.

## Problem and approach

Teachers need more than a mark sheet: students should see why an answer is right or wrong, and teachers should see which concepts deserve revision. Classroom Quiz Lab combines short formative assessments, original diagrams, targeted retries and a local classroom dashboard. The app uses only fictional learner IDs (Demo A–D) and original sample questions.

## Run the app

**Quick start:** clone or download this repository and open `index.html` in a modern browser. The HTML bundles all styles, question content, diagrams and scripts. No installation, API key, account or internet connection is needed. Some browsers restrict `file://` local storage; for predictable persistence, use the local server below.

**Recommended development setup:** Node.js 22+ and npm. From the project root:

```sh
npm run build
npm test
npm start
```

Open `http://127.0.0.1:4173` in a browser. No npm packages are required. Stop the server with Ctrl+C. `npm run build` regenerates the standalone HTML from the source files.

## Demo and screenshots

[Open Classroom Quiz Lab](https://soodgit.github.io/classroom-quiz-lab/) or download `index.html` and open it locally. The hosted subject picker was verified on 14 December 2026.

[Codex evidence pack](CODEX_EVIDENCE.md) · [Contributor guide](AGENTS.md)

![Home](screenshots/01-home.png)

[Visual feedback](screenshots/02-visual-feedback.png) · [Quiz results](screenshots/03-results.png) · [Teacher dashboard](screenshots/04-dashboard.png) · [Mobile](screenshots/05-mobile.png)

## Demo walkthrough (approximately 90 seconds)

1. Open the app, leave the learner as Demo A, select Science in Action.
2. Choose an incorrect answer on the ultrasound question. Notice the correct answer, text explanation and sound/echo diagram.
3. Finish the six questions. The result shows percentage, missed concepts and the option to retry missed questions only.
4. Retry the missed question to see the separate attempt recorded.
5. Open Teacher dashboard, choose Load 12 demo attempts. Examine class accuracy, concept-level performance, subject filter and attempt history. Export CSV or clear scores.

## Features

- 18 original multiple-choice questions in AI & Computing (classes 8–10), Science (6–8) and Maths (6–8).
- Immediate correct/incorrect feedback, explanatory text and SVG visual for every question.
- Live score, progress, final results and targeted retry of missed concepts.
- Four fictional learner profiles; 12 deterministic demo attempts generated on demand.
- Teacher dashboard with weighted accuracy (correct answers / all answered questions), attempt counts, concept mastery, subject filter and CSV export.
- Local browser storage, no server-side personal data, no external scripts or telemetry.
- Responsive desktop/mobile interface, keyboard-operable controls, text feedback alongside color and accessible diagram captions.

## Architecture

| File | Purpose |
| --- | --- |
| `index.html` | Bundled offline application / quick-start entry point |
| `src/index.template.html` | App shell |
| `src/questions.js` | Original static question bank and topic metadata |
| `src/core.js` | Session state, grading, analytics, synthetic records, storage and CSV |
| `src/visuals.js` | SVG visual explanations |
| `src/app.js` | Student and teacher UI, interaction and navigation |
| `src/style.css` | Responsive UI and accessibility styles |
| `build.cjs` | Dependency-free HTML bundling |
| `server.cjs` | Minimal local static HTTP server |
| `tests/core.test.cjs` | Automated Node.js unit tests |
| `tests/browser_smoke.py` | Optional Chromium/Playwright end-to-end smoke checks |
| `screenshots/` | Five actual desktop and mobile screenshots captured by CI |
| `.github/workflows/verify.yml` | Automated build, tests, browser checks and screenshot capture |
| `TEST_REPORT.md` | Verification results and limitations |
| `SUBMISSION_DRAFT.md` | Draft submission information, not sent |

## Testing

```sh
npm test
```

This runs the 11 unit tests and a rehearsal of every possible subset of missed questions in each topic. Run `npm run rehearsal` to check the 192 retry scenarios separately.

Optional browser smoke checks need Python 3, Playwright and a locally installed Chromium browser. Set `CHROMIUM_PATH` to your executable if it is not `/usr/bin/chromium`:

```sh
python -m pip install playwright
python tests/browser_smoke.py
```

The default browser test starts a temporary loopback server. In a restricted environment that blocks navigation to local files or localhost, direct HTML rendering with a mocked storage object and CSV blob inspection can exercise the UI:

```sh
QUIZ_RENDER_ONLY=1 python tests/browser_smoke.py
```

The restricted mode does not validate native browser reload persistence or file download. However, the full GitHub Actions run on 14 December 2026 passed all 11 unit tests and native Chromium desktop/mobile tests, including browser reload persistence and actual CSV download. [Verified CI run](https://github.com/Soodgit/classroom-quiz-lab/actions/runs/49221379289). See TEST_REPORT.md for the evidence.

## Privacy, limitations and next steps

- Only dummy learner data is supported. The teacher dashboard is a demo view, not an authenticated teacher account. There is no shared classroom database or device-to-device synchronization.
- Scores are stored on the browser/device, not a remote service. Clearing browser storage removes scores. An in-memory fallback warns when persistence is unavailable.
- Content and visuals are curated and deterministic; the app does not call a generative AI model. It has not been officially endorsed or curriculum-certified by CBSE. Teacher review and additional grade-specific content would be needed for school-wide use.
- A production version could add a teacher-authored question editor, multilingual content, accessibility review and a consent-aware authenticated school deployment.
- The original prototype used ChatGPT assistance. The [Codex evidence pack](CODEX_EVIDENCE.md) describes the subsequent scoring checks, review and automation.
