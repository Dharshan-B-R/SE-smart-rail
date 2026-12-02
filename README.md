# SmartRail

A college-level railway reservation system project.

## Project progress
- Phase 1 — Foundation and requirements: documented.
- Phase 2 — Technology selection, architecture and starter scaffolding: added.
- Phase 2 local dependency installation and runtime verification: pending.
- Phases 3–7: not started.

See [Phase-by-phase roadmap](docs/ROADMAP.md) and [Phase 1–2 completion record](docs/PHASE_1_2_COMPLETION.md).

## Selected technology stack
- Frontend: React 19.3.1, TypeScript 7.0.2, Vite 8.4.0 and Tailwind CSS 4.3.5.
- Backend: Node.js 26.14.0 LTS and Express.js 5.3.0.
- Database: PostgreSQL 19.0.
- Communication: REST API.
- API testing: Postman.
- Version control: Git and GitHub.

Use stable compatible releases. See [Technology Decisions](docs/TECHNOLOGY_DECISIONS.md).

## Project structure

Frontend and backend are separate applications with separate source code, dependencies and setup instructions.

```text
SE-smart-rail/
├── frontend/       React + TypeScript + Vite + Tailwind CSS
├── backend/        Node.js + Express.js REST API
├── database/       PostgreSQL schema and sample data
├── tests/          Test cases and results
├── docs/           Requirements, design and project documents
├── .nvmrc          Node.js version
└── README.md
```

## Separation rules
- Frontend never connects directly to PostgreSQL.
- Backend owns business logic, validation, authentication and database access.
- Frontend communicates with backend through documented REST API endpoints.
- Frontend and backend maintain separate dependency files and environment configuration.
- Never commit real passwords, tokens or database credentials.

## Local setup
See [frontend setup](frontend/README.md) and [backend setup](backend/README.md). Database creation will be completed in Phase 3.

## Contributors
- B R Dharshan
