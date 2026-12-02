# SmartRail — Technology Decisions

## Selected technology stack

The project will use separate frontend and backend applications.

| Area | Selected technology | Purpose |
|---|---|---|
| Frontend | React + TypeScript | User interface |
| Frontend tooling | Vite | Development server and build |
| Styling | Tailwind CSS | Responsive styling |
| Backend runtime | Node.js | Runs server-side JavaScript |
| Backend framework | Express.js | REST API and server routes |
| Database | PostgreSQL | Relational data storage |
| API communication | REST API over HTTP | Frontend/backend communication |
| API testing | Postman | Endpoint testing |
| Version control | Git and GitHub | Source control |

## Version selection policy

Exact version numbers will be recorded when the development environment is initialized. At that time:
- Choose stable releases supported by the official project.
- Check compatibility between Node.js, React, Vite, TypeScript, Express and PostgreSQL.
- Avoid deprecated packages and preview releases.
- Use package lockfiles to keep installations consistent.
- Review dependency updates before applying them.

## Application separation

```text
SE-smart-rail/
├── frontend/     React + TypeScript + Vite + Tailwind CSS
├── backend/      Node.js + Express.js
├── database/     PostgreSQL schema and sample data
├── tests/        Test cases and results
└── docs/         Requirements, design and documentation
```

### Frontend responsibilities
- Display pages and reusable interface components.
- Collect and validate user input for usability.
- Call backend REST API endpoints.
- Display API results, loading states and errors.
- Never connect directly to PostgreSQL or store database credentials.

### Backend responsibilities
- Provide REST API endpoints.
- Validate all incoming data.
- Apply booking and cancellation rules.
- Authenticate administrators and enforce permissions.
- Connect to PostgreSQL and perform database operations.
- Return consistent responses and errors.

### Database responsibilities
- Store stations, trains, schedules, passenger and booking data.
- Enforce keys, relationships and constraints.
- Preserve consistent seat availability during booking and cancellation.

## Configuration and security
- Keep local secrets in ignored environment files.
- Commit safe `.env.example` files with placeholder values only.
- Never commit real passwords, tokens or database credentials.
- Use server-side validation and parameterized database queries.
- Protect administrator endpoints with authentication and authorization.

## Status
**Technology direction selected. Exact dependency versions and database access library will be confirmed during Phase 2 setup.**
