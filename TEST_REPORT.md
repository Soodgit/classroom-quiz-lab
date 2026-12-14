# Test report — Classroom Quiz Lab v1.0.0

## Executed checks

| Check | Result |
| --- | --- |
| `npm run build` | PASS — standalone HTML generated |
| `npm test` | PASS — 11/11 automated unit tests |
| Chromium desktop UI via direct HTML rendering | PASS |
| Chromium mobile viewport (390 × 844) UI via direct HTML rendering | PASS |
| All 18 questions, all visual types, correct/incorrect feedback | PASS |
| Navigation, score, missed-question review and targeted retry | PASS |
| Teacher analytics, subject filter and score reset | PASS |
| 12 demo attempts loaded idempotently | PASS |
| CSV generated in UI; filtered content inspected as a Blob | PASS |
| Persistence round-trip with test storage and UI reinitialization | PASS (mock storage) |
| No horizontal overflow on checked mobile screens | PASS |
| JavaScript errors during direct UI smoke test | None observed |

## Environment and caveats

Node.js v22.16.0. The available Chromium browser blocked navigation to `file://` and `http://127.0.0.1` with `ERR_BLOCKED_BY_ADMINISTRATOR`. The app was therefore tested in Chromium by rendering the bundled HTML directly (`QUIZ_RENDER_ONLY=1`). The browser smoke test injected a mock local storage object and inspected the generated CSV Blob; native storage across a real page reload, actual file download and normal URL navigation remain unverified in this environment. The ordinary browser test is included for rerunning on an unrestricted local machine. No production deployment or external submission was performed.

Screenshots were captured from the actual rendered app; displayed attempts and scores are synthetic or generated during testing.

## Follow-up verification — GitHub Actions, 14 December 2026

[Successful CI run #1](https://github.com/Soodgit/classroom-quiz-lab/actions/runs/49221379289) used Node.js 22 and Playwright Chromium. The build reproduced `index.html` without a diff. Logs show 11 tests passed, 0 failed, and the browser checks passed for all 18 questions, visual feedback, scoring, retry, analytics, filters, CSV, demo deduplication, reset and layout overflow. Native reload persistence, actual CSV download and local-only requests were also verified. The screenshot artifact was published and all five PNGs were committed to `screenshots/`. These results resolve the earlier local testing limitations. Public Pages URL reachability and organizer submission are separate from these tests.

## Retry rehearsal · 14 December 2026

Node.js 24.24.0 and npm 11.21.3 reproduced the committed bundle. The Git blob ID was `ec309b4ed24b230bcb3f3a4d5fb306883e5e6532`. All 11 baseline tests passed. The [rehearsal](tests/rehearsal.cjs) passed 64 patterns per topic, 192 in total. This covers every subset of missed questions followed by a correct retry where applicable.

A negative control using a temporary unweighted average of attempt percentages failed as expected (92% versus 86%). The published scoring function was unchanged. The Pages home screen loaded in Cloud Browser. Local Chromium was missing during this follow-up. See the GitHub Actions runs for browser testing.
