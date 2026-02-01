# Palette's Journal - Critical UX/Accessibility Learnings

## 2025-05-14 - [Initial Observation]
**Learning:** The application uses many icon-only buttons and interactive `div` elements that lack proper accessibility attributes like `aria-label` and `aria-expanded`. Additionally, standard focus rings are applied using `focus:`, which can be distracting for mouse users.
**Action:** Always prefer `focus-visible:` for focus indicators and ensure all icon-only interactive elements have descriptive `aria-label` attributes.
