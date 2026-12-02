# SmartRail

A college-level railway reservation system project.

## Project progress
- Phase 1 — Foundation and requirements: documented.
- Phase 2 — Technology selection and system design: documented; local setup verification pending.
- Phases 3–7: not started.

See [Phase-by-phase roadmap](docs/ROADMAP.md) and [Phase 1–2 completion record](docs/PHASE_1_2_COMPLETION.md).

## Project goals
- Search trains by source, destination and journey date.
- View train and seat availability.
- Enter passenger details and create a booking.
- Retrieve booking details using a PNR.
- Cancel an eligible booking.
- Provide basic administrator features for managing railway data.

## Selected technology stack
- Frontend: React 19.3.1, TypeScript, Vite 8.4.0 and Tailwind CSS 4.3.5.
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
├── frontend/       # React user interface
├── backend/        # Express API and business logic
├── database/       # PostgreSQL schema and sample data
├── tests/          # Test cases and results
├── docs/           # Requirements, design and project documents
├── .nvmrc          # Node.js version
└── README.md
```

## Separation rules
- Frontend never connects directly to PostgreSQL.
- Backend owns business logic, validation, authentication and database access.
- Frontend communicates with backend through documented REST API endpoints.
- Frontend and backend maintain separate dependency files and environment configuration.
- Never commit real passwords, tokens or database credentials.

## Development
Local setup instructions will be finalized as the applications are initialized. Start with the [Phase 1–2 completion record](docs/PHASE_1_2_COMPLETION.md).

## Contributors
- B R Dharshan
