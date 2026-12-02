# SmartRail — Technology Decisions

## Selected stack

The versions below match the developer's installed environment where applicable and use supported stable releases.

| Layer | Technology | Project version | Purpose |
|---|---|---:|---|
| Frontend | React | 19.3.1 | User interface |
| Frontend language | TypeScript | 7.0.2 | Type-safe frontend code |
| Frontend tooling | Vite | 8.4.0 | Development and production build |
| Styling | Tailwind CSS | 4.3.5 | Responsive styling with official Vite plugin |
| Backend runtime | Node.js | 24.14.0 LTS | Server-side JavaScript runtime |
| Backend framework | Express.js | 5.3.0 | REST API |
| Database | PostgreSQL | 18.6 installed | Relational data storage |
| API testing | Postman | Current stable version | API testing |
| Version control | Git + GitHub | Supported versions | Source control |

## Local environment reported
- Node.js: 24.14.0
- npm: 11.9.0
- PostgreSQL client (psql): 18.6

Node.js 24 is an LTS release line and remains supported. PostgreSQL 18 is supported. Use the latest available minor update for the installed PostgreSQL major version when convenient; no major-version upgrade is needed for this project.

## Application separation
- `frontend/`: React user interface only.
- `backend/`: Express API, validation, business logic, authentication and database access.
- `database/`: PostgreSQL schema and sample data.
- `tests/`: test cases and results.
- `docs/`: requirements and design.

The frontend must never connect directly to PostgreSQL. It communicates with the backend using REST API calls.

## Version policy
- Prefer stable LTS releases.
- Keep package lockfiles committed.
- Avoid deprecated or preview packages.
- Check compatibility before upgrading dependencies.
- Keep frontend and backend dependencies separate.

## Configuration and security
- Store local secrets in ignored `.env` files.
- Commit only safe `.env.example` placeholders.
- Never commit passwords, tokens or database credentials.
- Validate requests on the server and use parameterized SQL queries.

## Official references
- Node.js release status: https://nodejs.org/en/about/previous-releases
- PostgreSQL version support: https://www.postgresql.org/support/versioning/
- React versions: https://react.dev/versions
- Vite releases: https://vite.dev/releases
- Tailwind CSS Vite installation: https://tailwindcss.com/docs/installation/using-vite
- Express support: https://expressjs.com/en/support/

## Status
Technology choices documented. Local versions have been detected; dependency installation and application startup still need to be tested.
