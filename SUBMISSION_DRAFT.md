# Build with Codex — proposed submission (review only)

**Project title:** Classroom Quiz Lab — Learn by Seeing

**Suggested category (if offered):** Education / EdTech / Productivity

**Problem statement:** Conventional classroom quizzes often provide marks without helping students understand misconceptions. Teachers also lack quick concept-level feedback to plan revision.

**Solution:** Classroom Quiz Lab is a dependency-free, offline-first web app that combines visual formative assessment with a teacher dashboard. It offers 18 original practice questions across AI, Science and Maths for classes 6–10. Every response unlocks an explanation and diagram; learners can review and retry missed concepts. A teacher can load fictional attempts, inspect concept accuracy, filter by subject and export scores as CSV.

**Technology:** HTML, CSS, JavaScript, SVG, browser local storage, Node.js build and test tools. No API keys, external services or real student information. The app is a deterministic prototype, not an AI inference service.

**Impact:** Helps students learn from errors and helps teachers identify concepts needing revision, including in classrooms with limited connectivity.

**Testing:** 11/11 automated unit tests passed in GitHub Actions. Full desktop and mobile Chromium smoke tests passed, covering all 18 questions, native reload persistence and actual CSV download. [Verified CI run](https://github.com/Soodgit/classroom-quiz-lab/actions/runs/49221379289). See TEST_REPORT.md.

**AI-assisted development disclosure:** This prototype was generated with ChatGPT assistance. Actual use of the standalone Codex application/CLI has not been demonstrated. If the contest requires a verified Codex session, run and meaningfully review/improve this project in Codex and truthfully document that work before submitting. Do not invent a session ID or claim unperformed work.

**Repository / live demo URL:** https://github.com/Soodgit/classroom-quiz-lab (public source repository). GitHub Pages enabled; expected demo URL: https://soodgit.github.io/classroom-quiz-lab/ (public reachability not independently verified).

**Demo:** `index.html`; README contains a 90-second walkthrough; five actual screenshots are available in the `screenshots/` directory.

**Submission status:** Draft only. Organizer's exact form fields and portal status are not verified. GitHub source publication is separate from organizer submission. No official PR, form submission or email has been sent.
