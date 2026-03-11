<!--
Sync Impact Report:
- Version change: 1.0.0 → 1.1.0
- List of modified principles:
  - Added VI. Code Style & Formatting
- Added sections: N/A
- Removed sections: N/A
- Templates requiring updates:
  - ✅ .specify/templates/plan-template.md (Updated Constitution Check for Code Style)
- Follow-up TODOs: None
-->
# Clean Architecture Project Constitution

## Core Principles

### I. Clean Architecture
Strict separation of concerns using Clean Architecture. 
Rationale: The project MUST firmly divide the application into a layered backend and a component-based frontend with clear architectural boundaries.

### II. Spring MVC Layered Backend
The backend application MUST use Spring MVC and strictly adhere to a layered structure: Controller → Service → Repository. 
Rationale: Business logic MUST exclusively reside in the Service layer. Controllers MUST only handle HTTP routing and validation; Repositories MUST only handle data persistence.

### III. React Component-Based Frontend
The frontend MUST follow a React component-based architecture. 
Rationale: Interfaces MUST be built using modular, reusable components with explicitly defined props and state management to ensure code maintainability.

### IV. Test-Driven Development (TDD)
Core business logic and critical modules MUST be developed using Test-Driven Development (TDD). 
Rationale: Write failing tests first, then write the minimal code to pass them. This ensures critical paths are fully covered, verified, and well-designed from the start.

### V. Simplicity & Maintainability
No over-engineering. 
Rationale: Maintain simple, understandable, and highly maintainable solutions over clever but complex ones. Any complex architectural patterns or external dependencies MUST be explicitly justified.

### VI. Code Style & Formatting
Strict adherence to defined coding styles and naming conventions.
Rationale: 
- Backend MUST follow **Google Java Style Guide** (Standardized formatting, Checkstyle enforcement).
- Frontend MUST use **Prettier** for automated formatting and **ESLint** for code quality.
- Naming Conventions: `PascalCase` for classes/interfaces/React components, `camelCase` for variables/methods, `UPPER_SNAKE_CASE` for constants. Interfaces should be descriptive without arbitrary `I` prefixes (e.g. `UserService` instead of `IUserService`).

## Technology Stack Constraints

- **Backend**: Java, Spring Framework (Spring MVC).
- **Frontend**: React, component-based styling.
- **Architecture**: Clean Architecture principles strictly enforced.

## Development Workflow

- All critical backend services and complex frontend logic MUST undergo TDD.
- Simplicity is prioritized in code reviews; reviewers MUST push back on unnecessary abstractions.

## Governance

All PRs and code reviews MUST verify compliance with the Core Principles. Layer violations (e.g., Controller accessing Repository directly, or business logic in React components instead of appropriate custom hooks or backend services) are grounds for rejection. Overly complex solutions MUST be flagged and simplified prior to merging. Code style violations MUST be automatically blocked by CI pipelines (via Checkstyle, ESLint, Prettier).

**Version**: 1.1.0 | **Ratified**: 2026-03-10 | **Last Amended**: 2026-03-10
