# SmartRail — Phase-by-Phase Development Plan

SmartRail is a college-level railway reservation system. The frontend and backend are separate applications. The frontend communicates with the backend through a REST API; only the backend accesses PostgreSQL.

## Current progress
- **Phase 1 — Foundation and requirements: Completed**
- **Phase 2 — Technology selection and system design: Design completed; local installation verification pending**
- Phase 3 to Phase 7: Not started

## Phase 1 — Project foundation and requirements
### Completed work
- Confirmed project objective and college-level scope.
- Identified Passenger and Administrator roles.
- Defined train search, schedule viewing, seat availability, booking, PNR lookup, cancellation and basic administration.
- Documented functional and non-functional requirements.
- Set project boundaries: no real railway integration, real payment gateway or unnecessary enterprise architecture.

### Deliverables
- `docs/PROJECT_SCOPE.md`
- `docs/PROJECT_REQUIREMENTS.md`
- `docs/DEVELOPMENT_PLAN.md`

### Exit condition
Requirements and scope are documented and agreed.

## Phase 2 — Technology selection and system design
### Selected stack
- Frontend: React 19.3.1, TypeScript, Vite 8.4.0 and Tailwind CSS 4.3.5.
- Backend: Node.js 26.14.0 LTS and Express.js 5.3.0.
- Database: PostgreSQL 19.0.
- API: REST over HTTP.
- API testing: Postman.
- Version control: Git and GitHub.

### Completed design work
- Defined independent frontend and backend applications.
- Defined frontend-to-backend REST communication.
- Defined backend-only database access.
- Documented logical architecture and passenger/admin workflows.
- Defined initial API route plan.
- Added safe environment-variable examples and Node version file.

### Pending local verification
- Install/confirm Node.js 26.14.0 LTS and PostgreSQL 19.
- Run the frontend and backend setup commands.
- Confirm dependencies install successfully on the user's Windows machine.

### Deliverables
- `docs/TECHNOLOGY_DECISIONS.md`
- `docs/SYSTEM_DESIGN.md`
- `docs/API_PLAN.md`
- `frontend/.env.example`
- `backend/.env.example`
- `.nvmrc`

### Exit condition
The architecture and technology choices are documented, and local toolchain setup is verified.

## Phase 3 — Database design and setup
- Identify tables and relationships for stations, trains, schedules, passengers, bookings and administrators.
- Model ordered route stops and journey dates.
- Prepare the entity-relationship diagram and data dictionary.
- Define keys, constraints and validation rules.
- Create PostgreSQL schema and sample data.
- Test search, availability, booking and cancellation queries.

**Deliverables:** ER diagram, data dictionary, schema and sample data.
**Exit condition:** schema and sample data support the agreed workflows.

## Phase 4 — Backend development
- Initialize Express backend separately in `backend/`.
- Configure PostgreSQL access and environment variables.
- Add request validation and centralized error handling.
- Implement train search and availability.
- Implement booking, PNR lookup and cancellation.
- Implement administrator authentication and management APIs.
- Add tests and API documentation.

**Deliverables:** backend application, API documentation and tests.
**Exit condition:** core backend endpoints pass tests.

## Phase 5 — Frontend development
- Initialize React + TypeScript + Vite separately in `frontend/`.
- Configure Tailwind CSS.
- Build passenger search, results, details, booking, PNR and booking-history pages.
- Build administrator sign-in and management pages.
- Add responsive layouts, validation and loading/error states.
- Connect to backend REST APIs.

**Deliverables:** frontend application and setup instructions.
**Exit condition:** main pages work with backend APIs.

## Phase 6 — Integration and testing
- Test complete search-to-booking workflow.
- Test PNR retrieval and cancellation.
- Test administrator operations and access control.
- Test invalid input, unavailable seats and database errors.
- Verify seat counts and fix defects.

**Deliverables:** executed test cases and corrected application.
**Exit condition:** all agreed core workflows pass.

## Phase 7 — Documentation and final submission
- Complete setup instructions and README.
- Prepare college report, diagrams and screenshots.
- Prepare presentation and demonstration.
- Check repository for secrets and unnecessary files.
- Test setup from a fresh clone.

**Deliverables:** final source, report, diagrams, presentation and demonstration.
**Exit condition:** project is ready for college evaluation.

## Working rules
- Keep frontend and backend separate.
- Frontend must never connect directly to PostgreSQL.
- Backend owns business logic, validation, authentication and database access.
- Never commit real credentials or tokens.
- Use supported stable releases and test dependency upgrades.
- Keep features within the approved college-level scope.
- A phase is complete only after its exit conditions are verified.
