# Classroom Quiz Lab

Keep the downloaded app usable without accounts, a network connection or a build tool.

## Where to make changes

- Edit the files in `src/`. Regenerate `index.html` with `npm run build`. Never edit the bundle by hand.
- Keep the per-question explanation and visual together in `questions.js`. Each visual needs a meaningful caption. Check the answer, distractors and diagram together on a phone.
- Keep scoring, retries, storage and CSV logic in `core.js`. Count answers when aggregating accuracy. A retry records a new attempt and leaves the first attempt intact.
- Limit examples to Demo A through D. Keep scores on the device. Never commit real learner data, credentials or private session transcripts.
- Retain keyboard navigation, textual feedback and a visible focus state. Escape text inserted into HTML or SVG.

## Before publishing

1. Use Node.js 22 or newer. Run `npm run build`, `npm test` and `git diff --exit-code -- index.html` after staging any regenerated bundle.
2. Run `npm run rehearsal` for a concise report of the synthetic classroom exercise. For scoring changes, include a case with attempts of unequal length.
3. Run `python tests/browser_smoke.py` with Playwright and Chromium, or verify the corresponding GitHub Actions job. The render-only fallback cannot establish native persistence or file downloads.
4. Compare the live app to the README walkthrough. Keep dates, model names, verification results and limitations in the evidence pack tied to actual work. A successful test run cannot establish workshop attendance.
