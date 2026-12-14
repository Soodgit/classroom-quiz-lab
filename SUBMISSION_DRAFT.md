# Build with Codex — proposed submission (review only)

**Project title:** Classroom Quiz Lab — Learn by Seeing

**Suggested category (if offered):** Education / EdTech / Productivity

**Problem statement:** Conventional classroom quizzes often provide marks without helping students understand misconceptions. Teachers also lack quick concept-level feedback to plan revision.

**Solution:** Classroom Quiz Lab is a dependency-free, offline-first web app that combines visual formative assessment with a teacher dashboard. It offers 18 original practice questions across AI, Science and Maths for classes 6–10. Every response unlocks an explanation and diagram; learners can review and retry missed concepts. A teacher can load fictional attempts, inspect concept accuracy, filter by subject and export scores as CSV.

**Technology:** HTML, CSS, JavaScript, SVG, browser local storage, Node.js build and test tools. No API keys, external services or real student information. The app is a deterministic prototype, not an AI inference service.

**Impact:** Helps students learn from errors and helps teachers identify concepts needing revision, including in classrooms with limited connectivity.

**Testing:** 11/11 automated unit tests passed in GitHub Actions. Full desktop and mobile Chromium smoke tests passed, covering all 18 questions, native reload persistence and actual CSV download. [Verified CI run](https://github.com/Soodgit/classroom-quiz-lab/actions/runs/49221379289). See TEST_REPORT.md.

**Development record:** The initial prototype used ChatGPT assistance. Codex in ChatGPT Work Mode subsequently implemented and tested the retry rehearsal across 192 patterns. See the [Codex evidence pack](CODEX_EVIDENCE.md) for scope, model information and limitations.

**Links:** [Public repository](https://github.com/Soodgit/classroom-quiz-lab) · [Live app](https://soodgit.github.io/classroom-quiz-lab/) · [Walkthrough](README.md#demo-walkthrough-approximately-90-seconds) · [Screenshots](screenshots/)

This document contains project information only. The organizer sends submission receipts privately.
