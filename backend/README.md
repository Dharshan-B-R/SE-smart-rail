# SmartRail Backend

## Selected stack
- Node.js 26.14.0 LTS
- Express.js 5.3.0
- PostgreSQL 19.0
- REST API

## Responsibility
The backend owns API routes, business logic, server-side validation, administrator authentication and all database access.

**The backend is the only application allowed to connect to PostgreSQL.**

## Local setup
Use Node.js 26.14.0 LTS.

Backend initialization and dependency installation will be completed in Phase 4. Keep a separate `package.json`, lockfile and local `.env` file inside this folder.

Copy `.env.example` to `.env` locally and replace placeholder database credentials with your local values. Never commit the real `.env` file.

## Development address
http://localhost:4000

Health check:
http://localhost:4000/api/v1/health

Backend implementation begins in Phase 4.
