# Tasks: Task Management Application

**Input**: Design documents from `specs/001-task-management-app/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/api.md

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Initialize React frontend project using Vite and verify standard folders (`frontend/src/`).
- [X] T002 Initialize Spring Boot backend project (Java 17, Spring Web, Data JPA, H2, Validation) and verify standard folders (`backend/src/main/java/com/example/tasks/`).
- [X] T003 [P] Configure strict Checkstyle mapping to Google Java Style in the backend.
- [X] T004 [P] Configure ESLint and Prettier within the React frontend.
- [X] T005 [P] Setup backend `application.yml`/`application.properties` to map the in-memory H2 database.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [X] T006 Setup the global `RFC 7807` error handler (`@ControllerAdvice`) in `backend/src/main/java/com/example/tasks/config/GlobalExceptionHandler.java`.
- [X] T007 [P] Create the base `Task` data entity model mapped to H2 (`backend/src/main/java/com/example/tasks/model/Task.java`).
- [X] T008 [P] Initialize the core `TaskRepository` interface extending Spring Data JPA (`backend/src/main/java/com/example/tasks/repository/TaskRepository.java`).
- [X] T009 [P] Setup Axios instance in frontend with base URL and generic error interceptor (`frontend/src/services/apiClient.ts` or `.js`).

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Manage Tasks (Priority: P1) 🎯 MVP

**Goal**: As a user, I want to create, view, update, and delete tasks so that I can thoroughly track of my work items over time.

**Independent Test**: The user can create a new task and see it immediately appear in the user interface, then edit its details, and finally delete it.

### Tests for User Story 1 (MANDATORY for critical modules) ⚠️

- [X] T010 [P] [US1] Create frontend test suite `frontend/src/__tests__/TaskFormValidation.test.tsx` verifying Title required, Priority 1-5, Due Date future rules.
- [X] T011 [P] [US1] Create backend unit tests `backend/src/test/java/com/example/tasks/controller/TaskControllerTest.java` verifying 400 Bad Request + RFC 7807 problem details for CRUD operations.

### Implementation for User Story 1

- [X] T012 [P] [US1] Implement `TaskService` handling business logic for CRUD operations including strict status transitions (`backend/src/main/java/com/example/tasks/service/TaskService.java`).
- [X] T013 [US1] Implement `TaskController` mapping endpoints `GET /api/tasks`, `POST /api/tasks`, `PUT /api/tasks/{id}`, `DELETE /api/tasks/{id}` based on `contracts/api.md` (`backend/src/main/java/com/example/tasks/controller/TaskController.java`) (depends on T012).
- [X] T014 [P] [US1] Create frontend `TaskService.js` handling Axios requests for CRUD routes (`frontend/src/services/TaskService.js`).
- [X] T015 [US1] Implement `TaskModal` component in React `frontend/src/components/TaskModal.tsx` mapping fields: Title, Description, Priority, Due Date, Status.
- [X] T016 [US1] Introduce optimistic UI update strategy inside `TaskModal` for edits (prepopulate UI immediately, then sync) in accordance to FR-003.
- [X] T017 [US1] Wire strict dual-validation UI mapping: Apply form-level summary at the top + inline red text below fields inside `TaskModal` component (FR-007).
- [X] T018 [US1] Implement `TaskList` displaying all current tasks and integrate `TaskModal` creation overlay `frontend/src/components/TaskList.tsx`.

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Filter and Organize Tasks (Priority: P2)

**Goal**: As a user, I want to filter my tasks by their status or priority so that I can quickly identify and focus on the most critical or actionable items.

**Independent Test**: The user can select a specific status or priority filter and observe the task list isolate only the relevant tasks.

### Tests for User Story 2 (MANDATORY for critical modules) ⚠️

- [X] T019 [P] [US2] Create backend unit tests ensuring `/api/tasks?status=X` and `/api/tasks?priority=Y` resolve correctly via MockMvc.
- [X] T020 [P] [US2] Create frontend unit tests verifying DOM updates execute accurately when filter state changes.

### Implementation for User Story 2

- [X] T021 [P] [US2] Augment `TaskRepository` to handle custom JPA finder queries `findByStatus` and `findByPriority`.
- [X] T022 [US2] Augment `TaskController` and `TaskService` to capture optional `status` and `priority` query parameters mapped to contracts.
- [X] T023 [P] [US2] Augment frontend `TaskService.js` (actually `TaskService.ts`) to optionally pass query params.
- [X] T024 [US2] Implement `TaskFilterBar` React component `frontend/src/components/TaskFilterBar.tsx` exposing dropdowns for Status and Priority.
- [X] T025 [US2] Wire `TaskFilterBar` state changes to trigger rapid list updates inside the main application dashboard `frontend/src/pages/Dashboard.tsx` (actually `TaskList.tsx`).

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently.

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T026 [P] Ensure Sub-1s visual updates on filter actions (SC-003). Check React state hydration paths cleanly map without heavy re-renders.
- [X] T027 Run automated backend Checkstyle and frontend ESLint formatting passes.
- [X] T028 Read through `checklists/full-stack-requirements.md` ensuring strict symmetric validation constraints hold true manually.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Can start immediately. Bootstraps the web scaffold.
- **Foundational (Phase 2)**: Depends on Setup. Hooks up the DB connection and standard API response formatter.
- **User Stories (Phase 3+)**: Must wait until the RFC 7807 Handler and Entity mapping are complete.

### Parallel Opportunities

- The creation of the Frontend (Vite) and Backend (Spring) scaffolds (T001, T002) can be accomplished simultaneously.
- Foundational `Task.java` model and `TaskRepository.java` interface can be written while another engineer wires up the generic Axios client layer.
- Frontend component layouts (Modals) can be scaffolded using mocked data while the Spring Boot REST controllers are being written.
- Test suites can be built parallel to Models/Database entities before the controller connects them (TDD approach).

---

## Parallel Example: User Story 1

```bash
# Launch generic Frontend/Backend setups together:
Task: "T001 Initialize React frontend project using Vite"
Task: "T002 Initialize Spring Boot backend project"

# Then Launch all tests & models for User Story 1 together:
Task: "T010 Create frontend test suite verifying CRUD rules"
Task: "T011 Create backend unit tests verifying 400 Bad Request + RFC 7807"
Task: "T007 Create the base Task data entity model mapped to H2"
```

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational 
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Verify the React application successfully maps to the Spring Endpoints and Modal UX acts optimistically.

### Incremental Delivery

1. Setup full architectural flow (Spring Boot <-> React Axios).
2. Wire basic MVP Creation & Retrieval limits (User Story 1).
3. Wire the more complex Query Params for sorting capabilities (User Story 2).
