## 2025-05-15 - [Semantic Buttons and Group Hover]
**Learning:** When converting clickable 'div' elements to semantic 'button' elements, ensure that any child elements relying on 'group-hover' still have the 'group' class on the new parent 'button'. Also, 'cursor-pointer' is redundant on buttons but harmless.
**Action:** Always check for 'group-hover' in children when refactoring parent containers to semantic buttons.
