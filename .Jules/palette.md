# Palette's Journal - Critical UX/Accessibility Learnings

## 2025-05-14 - Splash Screen Interaction Blocker
**Learning:** The application features a multi-stage splash screen animation that lasts approximately 1.6 seconds. During this time, the `SplashScreen` component remains in the DOM with `pointer-events: none` but can still overlap interactive elements or prevent initial interactions if not accounted for. Automated tests (Playwright) must explicitly wait for this duration before attempting to interact with the UI.
**Action:** Always include a sleep/wait of at least 1.6s when starting frontend verification scripts for this project.
