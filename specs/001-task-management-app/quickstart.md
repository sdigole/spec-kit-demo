# Quickstart: Task Management Development

## Prerequisites
- Java 17+ installed.
- Maven `mvnw` included in backend wrapper.
- Node.js 18+ installed.
- NPM included.

## Backend (Spring Boot 3.x)

1. Navigate to the generated backend module.
2. Run standard Maven Spring Boot build:
   ```bash
   cd backend
   ./mvnw clean install
   ./mvnw spring-boot:run
   ```
3. API is live at localhost (configurable via `application.properties`/`application.yml`).

## Frontend (React + Vite)

1. Navigate to the generated frontend module.
2. Run standard Node scripts:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
3. UI is live at the standard Vite localhost port.

## H2 Database
- An embedded H2 database spins up completely in-memory alongside the backend. No database container or installation is required to start executing tasks. Data clears on restart.
