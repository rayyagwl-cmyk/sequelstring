## 2025-05-15 - [Accessible Chat Toggles and Forms]
**Learning:** For interactive chat components, semantic form structures (using `<form>` and `type="submit"`) are superior to manual key listeners as they provide native accessibility across devices. Additionally, toggles must correctly use `aria-expanded` and `aria-controls`, and their `aria-label` should dynamically update to reflect the next action (e.g., "Open chat" vs "Close chat") to be truly accessible.
**Action:** Always prefer `<form>` for message inputs and ensure toggle buttons have state-aware ARIA attributes and labels.
