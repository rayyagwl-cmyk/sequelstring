## 2024-11-20 - SplashScreen blocks UI interaction without API Key
**Learning:** The `SplashScreen.tsx` component features a multi-stage animation that stays on screen indefinitely if the application fails to initialize properly (e.g., due to a missing `GEMINI_API_KEY`). This blocks all UI interactions and makes frontend verification impossible without providing a dummy key in `.env.local`.
**Action:** Always check for required environment variables and provide dummy values in `.env.local` when performing automated frontend verification with Playwright.
