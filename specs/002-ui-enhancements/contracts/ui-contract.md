# UI Contract: CSS Variables and Themes

This contract defines the standard styles and themes for the application. All components MUST use these variables instead of hardcoded hex values or ad-hoc classes.

## Attribute Contract
The application theme is controlled by the `data-theme` attribute on the `<html>` element.

- `[data-theme='light']`: Default light mode.
- `[data-theme='dark']`: Dark mode.

## CSS Variable Tokens

These variables MUST be defined in both themes.

| Variable | Usage | Light Default | Dark Default |
|----------|-------|---------------|--------------|
| `--bg-main` | Page background | `#f8fafc` | `#0f172a` |
| `--bg-card` | Cards, Modals | `#ffffff` | `#1e293b` |
| `--text-primary` | Main text | `#1a1a1a` | `#f1f5f9` |
| `--text-secondary`| Muted text | `#64748b` | `#94a3b8` |
| `--border-color` | Dividers/Borders | `#e2e8f0` | `#334155` |
| `--accent-color` | Primary buttons/links | `#4299e1` | `#3b82f6` |
| `--error-color` | Validation errors | `#f56565` | `#ef4444` |

## Interaction Standards

- **Transitions**: Theme switching SHOULD use a `0.2s ease-in-out` transition on background and text colors.
- **Focus States**: Consistent focus outline (`--accent-color`) MUST be applied to all interactive elements for accessibility.
- **Z-Index**: Modals MUST reside at `z-index: 1000`.
