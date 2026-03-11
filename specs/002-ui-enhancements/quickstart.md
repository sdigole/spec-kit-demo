# Quickstart: UI Enhancements

Setup and development instructions for the theme and accessibility upgrades.

## Prerequisites
- Node.js 18+
- Existing Task App Frontend (v1.x)
- New dependency: `focus-trap-react`

## Setup
1. **Frontend Dependencies**:
   ```bash
   cd frontend
   npm install focus-trap-react
   ```

2. **Integration Verification**:
   - Run the frontend: `npm run dev`
   - Verify the theme toggle persists in `DevTools > Application > Local Storage`.

## Development Tasks
- Refactor `TaskModal.tsx` to include the `FocusTrap` wrapper.
- Update `App.css` to use the variables defined in `contracts/ui-contract.md`.
- Implement `useTheme.ts` hook for global state management.

## Accessibility Audit
To verify the SC-003 criterion:
1. Open the application in Chrome.
2. Open DevTools > Lighthouse.
3. Select "Accessibility" and "Desktop".
4. Run Report and verify score >= 90.
