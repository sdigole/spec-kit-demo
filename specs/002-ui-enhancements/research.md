# Research: UI Enhancements and Accessibility

This document resolves technical details for implementing centered modals, dark mode, and accessibility patterns.

## Decisions

### 1. Focus Trap Implementation
- **Decision**: Use `focus-trap-react`.
- **Rationale**: It is the industry standard for lightweight, accessible focus management in React. It handles complex edge cases (nested elements, tabbing through SVG/buttons) better than a manual implementation.
- **Alternatives considered**: Manual `useEffect` with keydown listeners (high maintenance, error-prone for nested tabs).

### 2. Theming Strategy
- **Decision**: Attribute-driven CSS Variables at the `:root` level.
- **Rationale**: 
  - Allows switching themes by changing a single attribute: `document.documentElement.setAttribute('data-theme', 'dark')`.
  - CSS variables (`--bg-color`, `--text-color`) propagate everywhere instantly.
  - Highly performant with no re-renders for styles.
- **Alternatives considered**: Class-based overrides (too verbose, high specificity conflict risk).

### 3. Dirty Check & Modal Exit
- **Decision**: React `useState` tracking `isDirty` with `window.confirm` or custom dialog.
- **Rationale**: 
  - Using a refined `onClose` handler that checks `isDirty` before executing the actual close logic.
  - For 'ESC' support, passing this handler to the focus trap's `onDeactivate` or a dedicated `useEffect` listener.
- **Alternatives considered**: Always prompt (annoying UX for viewing).

### 4. Centering and Scrolling Layout
- **Decision**: Flexbox for centering + `max-height` with `overflow-y: auto` for modal body.
- **Rationale**:
  - `display: flex; align-items: center; justify-content: center;` on the overlay.
  - `modal-content` will have `display: flex; flex-direction: column; max-height: 90vh;`.
  - `modal-body` will have `flex: 1; overflow-y: auto;`.
- **Alternatives considered**: Absolute positioning with transforms (harder to manage with dynamic content overflow).

## Best Practices
- **Accessibility**: Use `aria-modal="true"` and `role="dialog"`.
- **Persistence**: Store theme in `localStorage` with a fallback to `(prefers-color-scheme: dark)` if no preference exists.
- **Performance**: Use CSS transitions on variables for smooth theme switching.
