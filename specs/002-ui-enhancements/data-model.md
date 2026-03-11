# Data Model: UI State and Persistency

This document outlines the client-side data managed for UI enhancements.

## Client-Side Entities

### 1. UserPreference (Persistent)
Represents the user's localized configuration stored in `localStorage`.

- **theme**: `string` (values: `light`, `dark`) - Defaults to `light` or system preference.
- **timestamp**: `number` - Last updated to handle storage conflicts (optional).

### 2. FormState (Transient)
Represents the state of active forms (specifically in `TaskModal`).

- **isDirty**: `boolean` - True if any field value differs from its initial value.
- **isSubmitting**: `boolean` - True during API call.
- **errors**: `object` - Mapping of field names to error messages.

## State Transitions

### Theme Toggle
1. User clicks Toggle.
2. `useTheme` hook updates React state.
3. `useEffect` writes to `localStorage`.
4. `document.documentElement` attribute `data-theme` is updated.

### Modal Closing (Dirty Check)
1. Trigger: Close button click, ESC key, or Overlay click.
2. Check `isDirty`.
3. If `isDirty == true`: Show Confirmation.
4. If `isDirty == false` or Confirmed: Execute `onClose`.
