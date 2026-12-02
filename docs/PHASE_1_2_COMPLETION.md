# SmartRail — Phase 1 and Phase 2 Completion Record

**Updated:** 2 December 2026

## Phase 1 — Foundation and requirements

**Status: Documentation completed**

- Project purpose and college-level scope documented.
- Passenger and Administrator roles identified.
- Functional and non-functional requirements recorded.
- Initial feature list and project boundaries documented.
- Seven-phase development roadmap established.

Evidence:
- `docs/PROJECT_SCOPE.md`
- `docs/PROJECT_REQUIREMENTS.md`
- `docs/DEVELOPMENT_PLAN.md`
- `docs/ROADMAP.md`

## Phase 2 — Technology selection and system design

**Status: Design and repository configuration completed; local installation verification pending**

Selected technologies:
- React 19.3.1
- TypeScript (stable compatible release)
- Vite 8.4.0
- Tailwind CSS 4.3.5 with the official Vite plugin
- Node.js 26.14.0 LTS
- Express.js 5.3.0
- PostgreSQL 19.0
- REST API and Postman

Completed:
- Frontend/backend separation rules documented.
- Three-layer architecture documented.
- Passenger and administrator workflows documented.
- Initial API route plan documented.
- Development ports and environment variable names documented.
- `.nvmrc` added.
- Safe frontend and backend `.env.example` files added.

Evidence:
- `docs/TECHNOLOGY_DECISIONS.md`
- `docs/SYSTEM_DESIGN.md`
- `docs/API_PLAN.md`
- `.nvmrc`
- `frontend/.env.example`
- `backend/.env.example`

## Local verification still required

The repository tools can update GitHub files, but they do not verify the software installed on the user's Windows computer. Before Phase 2 is marked fully verified, run:

```powershell
node --version
npm --version
psql --version
```

Expected Node.js version: `v26.14.0`. PostgreSQL should report major version `19`.

Then initialize the separate frontend and backend applications and install dependencies. Commit the generated package lockfiles after successful installation.

## Next phase

**Phase 3 — Database design and setup**

Start by finalizing the entity-relationship diagram and data dictionary. Do not create the final schema until the route, schedule, seat and booking relationships are agreed.
