# SmartRail — Technology Decisions

## Status
**Selected for the project foundation. Local installation verification is pending.**

The following versions were checked against current official project release information on 2 December 2026. Use stable releases only; do not use alpha, beta, canary or experimental builds.

## Selected stack

| Layer | Technology | Selected version | Purpose |
|---|---|---:|---|
| Frontend | React | 19.3.1 | User interface |
| Frontend language | TypeScript | Stable release compatible with React/Vite | Type-safe frontend code |
| Frontend tooling | Vite | 8.4.0 | Development server and production build |
| Styling | Tailwind CSS | 4.3.5 | Responsive styling using the official Vite plugin |
| Backend runtime | Node.js | 26.14.0 LTS | Server-side JavaScript runtime |
| Backend framework | Express.js | 5.3.0 | REST API |
| Database | PostgreSQL | 19.0 | Relational data storage |
| API testing | Postman | Current stable desktop version | Manual API testing |
| Version control | Git + GitHub | Supported releases | Source control |

## Why this stack
- React provides reusable interface components.
- TypeScript helps catch common frontend mistakes during development.
- Vite provides a modern frontend development and build workflow.
- Tailwind CSS 4 uses its official Vite integration.
- Node.js LTS and Express 5 provide a maintained JavaScript backend.
- PostgreSQL provides relational tables, constraints and transactions needed for bookings.
- A single REST API keeps the two applications clearly separated.

## Application separation

```text
SE-smart-rail/
├── frontend/       React + TypeScript + Vite + Tailwind CSS
├── backend/        Node.js + Express.js REST API
├── database/       PostgreSQL schema and sample data
├── tests/          Test cases and results
└── docs/           Requirements and design
```

### Frontend responsibilities
- Render pages and reusable interface components.
- Collect user input and provide helpful client-side validation.
- Call backend REST endpoints.
- Display results, loading states and errors.
- Never connect directly to PostgreSQL or contain database credentials.

### Backend responsibilities
- Provide REST API endpoints.
- Validate all incoming data on the server.
- Apply booking and cancellation rules.
- Authenticate administrators and enforce permissions.
- Access PostgreSQL and manage database transactions.
- Return consistent responses and errors.

### Database responsibilities
- Store stations, trains, routes/schedules, passengers, bookings and administrator records.
- Enforce keys, relationships and constraints.
- Maintain correct seat availability during booking and cancellation.

## Version and dependency policy
- Node.js 26.14.0 is the selected LTS line for this project.
- Use stable package releases and keep package lockfiles committed.
- Do not install packages globally unless required by the official setup.
- Do not use deprecated Tailwind v3 setup instructions; use Tailwind v4's `@tailwindcss/vite` plugin.
- Confirm package compatibility before upgrading.

## Configuration and security
- Keep local secrets in ignored environment files.
- Commit only `.env.example` files with placeholder values.
- Never commit passwords, tokens or database credentials.
- Use server-side validation and parameterized database queries.
- Protect administrator endpoints with authentication and authorization.

## Official references checked
- Node.js downloads and release status: https://nodejs.org/en/download/
- React versions: https://react.dev/versions
- Vite releases: https://vite.dev/releases
- Tailwind CSS Vite installation: https://tailwindcss.com/docs/installation/using-vite
- Express version support: https://expressjs.com/en/support/
- PostgreSQL version support: https://www.postgresql.org/support/versioning/

## Next action
Verify Node.js and PostgreSQL installations locally, then initialize the separate frontend and backend applications with their own dependency files and lockfiles.
