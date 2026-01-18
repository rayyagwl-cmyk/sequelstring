## 2024-07-23 - Icon-Only Buttons Require Aria-Labels
**Learning:** The application uses icon-only buttons (e.g., in `GeminiChat.tsx`) that are inaccessible without explicit `aria-label` attributes. Sighted users can infer meaning from the icon, but screen reader users cannot. This is a recurring accessibility gap to watch for in this codebase.
**Action:** When encountering or creating new icon-only buttons, always add a descriptive `aria-label` to ensure they are accessible. For buttons that change function (like a toggle), ensure the label dynamically updates with the button's state.
