# Tasks: UI Enhancements and Accessibility

**Input**: Design documents from `/specs/002-ui-enhancements/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: TDD approach is requested for critical modules (Accessibility triggers and theme hooks).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `backend/src/`, `frontend/src/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Install frontend dependency `focus-trap-react` in `frontend/`
- [ ] T002 [P] Create `frontend/src/styles/theme.css` with CSS variables defined in UI Contract
- [ ] T003 [P] Import `theme.css` into `frontend/src/main.tsx` or `frontend/src/App.css`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Implement `useTheme` hook in `frontend/src/hooks/useTheme.ts` for theme state management
- [ ] T005 [P] Create unit tests for `useTheme` hook in `frontend/src/__tests__/useTheme.test.ts`
- [ ] T006 Implement theme persistence logic (localStorage) in `useTheme.ts`
- [ ] T007 [P] Update `frontend/src/App.css` to use CSS variables for global background and text colors

**Checkpoint**: Foundation ready - User Stories can now begin.

---

## Phase 3: User Story 2 - Dark Mode Personalization (Priority: P1) 🎯 MVP Increment

**Goal**: Implement theme toggle and persistent dark mode support.

**Independent Test**: Click toggle → Verify `data-theme` changes on `<html>` → Refresh → Theme persists.

### Tests for User Story 2
- [ ] T008 [P] [US2] Create unit tests for `ThemeToggle` component in `frontend/src/__tests__/ThemeToggle.test.tsx`

### Implementation for User Story 2
- [ ] T009 [US2] Create `ThemeToggle` component in `frontend/src/components/ThemeToggle.tsx`
- [ ] T010 [P] [US2] Create `ThemeToggle.css` for toggle styling
- [ ] T011 [US2] Integrate `ThemeToggle` into `frontend/src/components/TaskList.tsx` header section

**Checkpoint**: User Story 2 is fully functional and testable independently.

---

## Phase 4: User Story 1 - Premium Modal Experience (Priority: P2)

**Goal**: Center modals and implement scrollable body with fixed footer.

**Independent Test**: Open modal → Check centering → Add many tasks/content → Verify scroll with fixed footer.

### Tests for User Story 1
- [ ] T012 [P] [US1] Create visual regression or layout tests for modal centering in `frontend/src/__tests__/ModalLayout.test.tsx`

### Implementation for User Story 1
- [ ] T013 [US1] Update `frontend/src/components/TaskModal.css` for flexbox centering and fixed header/footer
- [ ] T014 [US1] Refactor `TaskModal.tsx` structure to support scrollable body (CSS `flex-direction: column`)
- [ ] T015 [US1] Ensure modal action buttons remain visible on 1366x768 viewports in `TaskModal.css`

**Checkpoint**: User Story 1 is fully functional and testable independently.

---

## Phase 5: User Story 3 - Accessible Interactions (Priority: P3)

**Goal**: Implement focus traps, keyboard 'ESC' support, and dirty checks.

**Independent Test**: Open modal → Tab through inputs → Verify ESC closes (or prompts if dirty) → Contrast check.

### Tests for User Story 3
- [ ] T016 [P] [US3] Create accessibility tests for `TaskModal` focus trap and keyboard events in `frontend/src/__tests__/ModalAccessibility.test.tsx`

### Implementation for User Story 3
- [ ] T017 [US3] Wrap modal content in `focus-trap-react` within `frontend/src/components/TaskModal.tsx`
- [ ] T018 [US3] Implement dirty check state in `TaskModal.tsx` form logic (refer to `data-model.md` for state definition)
- [ ] T019 [US3] Add `onKeyDown` listener for 'ESC' key with confirmation prompt if dirty in `TaskModal.tsx`
- [ ] T020 [P] [US3] Refine color contrast in `theme.css` to meet WCAG AA standards (>= 4.5:1)

**Checkpoint**: All user stories should now be independently functional and accessible.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T021 [P] Run Lighthouse Accessibility Audit and fix remaining issues
- [ ] T022 [P] Update `frontend/src/__tests__/TaskFormValidation.test.tsx` to reflect new modal behavior
- [ ] T023 Run automated formatting passes (Prettier/ESLint)
- [ ] T024 Perform final manual verification of all SCs on 1366x768 resolution
- [ ] T025 [P] Perform manual keyboard-only smoke test of Create Task flow (SC-004)

---

## Dependencies & Execution Order

### Phase Dependencies
- **Setup (Phase 1)**: No dependencies.
- **Foundational (Phase 2)**: Depends on Phase 1 completion.
- **User Stories (Phase 3+)**: All depend on Phase 2 (theming hook and variables).
- **Polish (Phase 6)**: Depends on completion of all User Stories.

### Parallel Opportunities
- T002 and T003 (Theming CSS) can run in parallel.
- ThemeToggle (US2) and Modal styling (US1) can be worked on in parallel once foundation is done.
- T020 (Contrast check) is parallel to US3 implementation.

---

## Implementation Strategy

### MVP First (Phases 1-3)
1. Complete Setup and Foundational theming.
2. Deliver User Story 2 (Dark Mode) as the first visual upgrade.
3. Validate independence from modal changes.

### Incremental Delivery
1. Add Story 1 (Modal Centering) - purely visual/CSS.
2. Add Story 3 (A11y/Safety) - adds interaction logic (Focus Trap/ESC).
3. Each story enhances the app without regressions in core task logic.
