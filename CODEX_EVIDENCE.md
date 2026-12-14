# Classroom Quiz Lab · Codex evidence pack

[Try the app](https://soodgit.github.io/classroom-quiz-lab/) · [Setup and walkthrough](README.md) · [Repository guidance](AGENTS.md) · [Verification runs](https://github.com/Soodgit/classroom-quiz-lab/actions/workflows/verify.yml)

**14 December 2026 · Question for this release**

If a learner misses one question out of six and then answers it correctly on a retry, what should a teacher see? The two scores are 83% and 100%. Across the seven answers the learner got six right, so the dashboard should show **86%**. Averaging the two scores gives 92% and gives too much weight to the one-question retry.

## Development record

The initial [prototype and tests](https://github.com/Soodgit/classroom-quiz-lab/commit/098e5052) were prepared with ChatGPT assistance. The [baseline](https://github.com/Soodgit/classroom-quiz-lab/commit/3a4eeeebc20de7e0e374a06a30962a65716b3c64) predates the Codex work documented here. No separate Codex session or exact model is established for that earlier work.

The following cycle used **Codex in ChatGPT Work Mode, based on GPT-6**, to build and ship a reproducible scoring check for this project. The session used repository inspection, code editing, shell execution, browser inspection and GitHub integration. The precise model snapshot and reasoning-effort setting were unavailable. The same session handled the eight stages below. The quiz itself runs locally and makes no model calls.

| Stage | Work performed and evidence |
| --- | --- |
| Understand | Traced the missed-question list from [student results](src/app.js) to [attempt records and analytics](src/core.js). The teacher sees both full attempts and shorter retries. |
| Plan | Specified a fixed expected result for each subset of mistakes. Each topic has six questions, so there are 64 subsets per topic. A perfect attempt needs no retry. |
| Build | Implemented [a classroom rehearsal](tests/rehearsal.cjs) using the real quiz functions. Each run marks a subset wrong, completes the attempt, then answers only that subset correctly. It uses one fictional learner and writes no learner data. |
| Test | Rebuilt the offline bundle and ran the 11 unit tests and all 192 patterns with Node.js 24.24.0. Checked the missed IDs, retry length, record validity, attempt and learner counts, totals, weighted accuracy and CSV row count. |
| Review | Replaced weighted accuracy with the mean of attempt percentages in a temporary copy. The rehearsal failed with 92 versus 86. The original implementation passed. No change to the production scoring formula was needed. |
| Document | Added [contributor instructions](AGENTS.md), this record, and the repeatable check in the [test report](TEST_REPORT.md). |
| Ship | Opened the [public Pages app](https://soodgit.github.io/classroom-quiz-lab/) and verified its subject picker. The release adds the rehearsal and supporting documents. The standalone HTML is unchanged from the baseline. |
| Automate | Added the rehearsal to [npm test](package.json). The [existing GitHub Actions workflow](.github/workflows/verify.yml) runs this command on main changes before browser tests and screenshot capture. |

## Reproduce the check

Use Node.js 22 or newer. From the repository root run the following commands.

```sh
npm run build
npm test
git diff --exit-code -- index.html
```

For the new check alone, run `npm run rehearsal`. Each of the three subjects should report 64 passing patterns. For a visual cross-check, use a fresh browser profile, follow the [science walkthrough](README.md#demo-walkthrough-approximately-90-seconds), and complete the one-question retry correctly. Open the dashboard **before** loading the demo attempts. Expect two attempts, one demo learner and 86% accuracy.

The rehearsal checks the combinations of correct and incorrect answers with one representative wrong choice. It does not check every distractor, the wording of the questions or a real classroom outcome. The [earlier browser run](https://github.com/Soodgit/classroom-quiz-lab/actions/runs/49221379289) covers the UI. Local Chromium was unavailable for this follow-up, so those earlier results are recorded separately.
