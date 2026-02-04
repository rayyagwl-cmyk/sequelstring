## 2025-05-14 - [Chat Accessibility & Semantics]
**Learning:** For interactive AI chat components, using semantic `<form>` elements and ARIA live regions (`role="log"`) provides a much more robust experience for screen reader and mobile users than manual key listeners on generic `divs`.
**Action:** Always refactor custom input `divs` to semantic `<form>` elements and ensure dynamic message areas have `aria-live` and appropriate roles.
