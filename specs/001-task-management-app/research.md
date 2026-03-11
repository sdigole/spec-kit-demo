# Phase 0: Research & Technical Decisions

## Technical Context Unknowns Resolution

### Language/Version
- **Decision**: Java 17 (Backend), Node.js / JavaScript (Frontend React 18).
- **Rationale**: Java 17+ is standard for modern Spring Boot 3.x (which provides the Spring MVC layer). React 18 is the current stable version for building modern components.
- **Alternatives considered**: None, as Spring MVC and React correspond to explicit Constitution and feature spec mandates.

### Primary Dependencies
- **Decision**: Spring Web, Spring Validation, Spring Data JPA, H2 Database (Backend); React, Axios, Bootstrap/Tailwind (Frontend).
- **Rationale**: Spring Validation specifically enforces the JSR-380 standards which will power the dual-validation and natively map to RFC-7807 `ProblemDetail` via `@ControllerAdvice`. Axios perfectly satisfies the fetch/axios requirement from the spec. H2 database keeps the system simple and maintainable without infrastructure overhead for an MVP.
- **Alternatives considered**: Postgres. Rejected for simplicity per the Constitution ("no over-engineering").

### Testing
- **Decision**: JUnit 5, MockMvc (Backend); Jest & React Testing Library (Frontend).
- **Rationale**: Required for TDD execution. MockMvc allows direct testing of the RFC 7807 ProblemDetail error formats without spinning up full servers.
- **Alternatives considered**: RestAssured (backend), Cypress (frontend). Placed aside for now to maintain simplicity and fast unit-testing focus per TDD mandates.

### Storage
- **Decision**: In-Memory H2 Database.
- **Rationale**: Keeps the project self-contained.

### Architecture Mapping
- **Decision**: Frontend will use Vite + React. Backend will use standard Spring Boot layout.
- **Rationale**: Keeps clear boundaries between frontend and backend.
