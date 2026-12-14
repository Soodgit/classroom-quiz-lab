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
