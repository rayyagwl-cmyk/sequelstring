## 2025-05-14 - GeminiChat Accessibility and SplashScreen Timing
**Learning:** In single-page applications with animated splash screens, automated UI verification must account for the animation duration (approx 1.6s in this app) before the main content becomes interactive. Additionally, using semantic `<form>` elements for chat inputs provides better native accessibility (Enter-to-submit) than manual key listeners.
**Action:** Always include a wait period after page load when testing apps with splash screens. Use `aria-live="polite"` on message logs to ensure real-time updates are announced.
