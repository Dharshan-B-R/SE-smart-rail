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

**Status: Technology, design and starter scaffolding added; local install verification pending**

Selected technologies:
- React 19.3.1
- TypeScript 7.0.2
- Vite 8.4.0
- Tailwind CSS 4.3.5 with the official Vite plugin
- Node.js 26.14.0 LTS
- Express.js 5.3.0
- PostgreSQL 19.0

Completed in the repository:
- Separate frontend and backend folders and package manifests.
- Frontend React/TypeScript starter page and Vite configuration.
- Tailwind CSS 4 Vite plugin configuration.
- Vite development proxy for `/api` to the backend.
- Minimal Express API application and health endpoint.
- Separate frontend and backend environment examples.
- Architecture, passenger/admin workflows and initial API plan.
- Node.js version file.

Evidence:
- `docs/TECHNOLOGY_DECISIONS.md`
- `docs/SYSTEM_DESIGN.md`
- `docs/API_PLAN.md`
- `frontend/package.json`
- `frontend/src/App.tsx`
- `frontend/vite.config.ts`
- `backend/package.json`
- `backend/src/app.js`
- `backend/src/server.js`
- `.nvmrc`
- `frontend/.env.example`
- `backend/.env.example`

## Local verification still required

The GitHub connection can create repository files, but it cannot verify software installed on the user's Windows computer. After pulling the changes, run:

```powershell
node --version
npm --version
psql --version
```

Expected Node.js version: `v26.14.0`. PostgreSQL should report major version `19`.

Then install dependencies independently in the frontend and backend folders and confirm both development servers start. Commit the generated package lockfiles after successful installation.

## Next phase

**Phase 3 — Database design and setup**

Finalize the entity-relationship diagram and data dictionary first. Agree on route stops, schedules, seats and booking relationships before creating the final schema.
