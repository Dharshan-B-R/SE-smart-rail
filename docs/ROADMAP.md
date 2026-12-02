# SmartRail — Phase-by-Phase Development Plan

SmartRail will be developed as a college-level railway reservation system. The frontend and backend are separate applications. The frontend communicates with the backend through a REST API; only the backend communicates with the database.

## Confirmed technology direction

| Layer | Technology |
|---|---|
| Frontend | React + TypeScript |
| Frontend build tool | Vite |
| Styling | Tailwind CSS |
| Backend runtime | Node.js |
| Backend framework | Express.js |
| Database | PostgreSQL |
| API style | REST API over HTTP |
| API testing | Postman |
| Version control | Git and GitHub |

At implementation time, select compatible stable releases and record exact versions. Do not use deprecated packages or preview releases.

## Phase 1 — Project foundation and requirements

### Work to complete
1. Confirm project objective and college-level scope.
2. Identify user roles: Passenger and Administrator.
3. Finalize passenger features:
   - Search trains by source, destination and journey date.
   - View train, route, schedule and seat availability.
   - Enter passenger details and book seats.
   - Receive a unique PNR/booking reference.
   - Retrieve booking details.
   - Cancel an eligible booking.
4. Finalize administrator features:
   - Secure administrator sign-in.
   - Add, view, update and deactivate trains.
   - Manage stations and train schedules.
   - View booking records.
5. Record functional and non-functional requirements.
6. Agree on naming, folder separation, Git commits and coding conventions.

### Files / deliverables
- `docs/PROJECT_SCOPE.md`
- `docs/PROJECT_REQUIREMENTS.md`
- `docs/DEVELOPMENT_PLAN.md`

### Phase completion checks
- Passenger and administrator roles are clear.
- Features and exclusions are agreed.
- Requirements are documented.

---

## Phase 2 — Technology setup and system design

### Work to complete
1. Confirm the stack: React + TypeScript, Vite, Tailwind CSS, Node.js, Express.js and PostgreSQL.
2. Check compatible stable versions and record them.
3. Define separate frontend and backend applications:
   - `frontend/` contains only user-interface code.
   - `backend/` contains API, business logic and database access.
   - `database/` contains SQL and database documentation.
   - `tests/` contains test cases.
4. Define frontend-to-backend communication through REST API.
5. Define development environment configuration and environment-variable examples.
6. Design passenger and administrator workflows.
7. Prepare:
   - Use-case diagram.
   - Context-level and Level-1 data-flow diagrams.
   - High-level architecture diagram.
   - Booking activity or sequence diagram.
8. Define initial API routes and request/response formats.

### Files / deliverables
- `docs/TECHNOLOGY_DECISIONS.md`
- `docs/SYSTEM_DESIGN.md`
- `docs/API_PLAN.md`
- Architecture and workflow diagrams.

### Phase completion checks
- Stack and compatible versions are recorded.
- Frontend/backend separation is visible in the repository.
- Main diagrams and API outline are reviewed.

---

## Phase 3 — Database design and setup

### Work to complete
1. Identify tables and fields for stations, trains, schedules, passengers, bookings and administrators.
2. Decide how train routes and intermediate stops are represented.
3. Decide how journey dates, departure/arrival times, seat classes and seat counts are stored.
4. Prepare an entity-relationship diagram.
5. Define primary keys, foreign keys, unique constraints and validation rules.
6. Normalize tables to avoid unnecessary duplication.
7. Create PostgreSQL database schema.
8. Add a small, realistic sample dataset.
9. Write and test queries for:
   - Train search by source, destination and date.
   - Schedule and stop details.
   - Seat availability.
   - Booking creation and lookup.
   - Booking cancellation and seat restoration.
10. Verify that booking operations cannot reduce seat availability below zero.

### Files / deliverables
- `docs/DATABASE_DESIGN.md`
- `database/schema.sql`
- `database/seed.sql`
- Entity-relationship diagram and data dictionary.

### Phase completion checks
- Schema can be created successfully.
- Relationships and constraints work.
- Sample train searches return expected records.
- Booking-related data can be stored and retrieved.

---

## Phase 4 — Backend development (Node.js + Express.js)

### Work to complete
1. Initialize the backend separately inside `backend/`.
2. Set up Express application, environment configuration and database connection.
3. Organize backend code into routes, controllers, services, database access and middleware where useful.
4. Add request validation and centralized error handling.
5. Implement administrator authentication and role protection.
6. Implement passenger API functions:
   - Search trains.
   - View train and schedule details.
   - Check seat availability.
   - Create booking and generate PNR.
   - Retrieve booking using PNR and suitable verification.
   - Cancel eligible booking.
7. Implement administrator API functions:
   - Manage stations.
   - Manage trains.
   - Manage schedules.
   - View bookings.
8. Use safe parameterized database queries and database transactions for booking/cancellation.
9. Add API documentation and backend tests.
10. Test endpoints with Postman.

### Files / deliverables
- Backend source under `backend/`.
- Separate `backend/package.json` and lockfile.
- `backend/.env.example` without real secrets.
- API documentation and test results.

### Phase completion checks
- Backend starts using its documented command.
- Database connection works.
- Core API endpoints return expected responses.
- Invalid requests are rejected safely.
- Booking and cancellation preserve correct seat counts.

---

## Phase 5 — Frontend development (React + TypeScript)

### Work to complete
1. Initialize the frontend separately inside `frontend/` using Vite.
2. Configure TypeScript and Tailwind CSS.
3. Create common layout, navigation, reusable components and page structure.
4. Build passenger pages:
   - Home page.
   - Train search form.
   - Search results.
   - Train details and availability.
   - Passenger details.
   - Booking confirmation with PNR.
   - PNR lookup.
   - My bookings.
5. Build administrator pages:
   - Administrator sign-in.
   - Dashboard.
   - Train management.
   - Station management.
   - Schedule management.
   - Booking records.
6. Connect frontend to backend REST API.
7. Add loading, empty, success and error states.
8. Add form validation and responsive layouts.
9. Keep API calls and UI components organized separately.

### Files / deliverables
- Frontend source under `frontend/`.
- Separate `frontend/package.json` and lockfile.
- Reusable UI components and page layouts.
- Frontend setup instructions.

### Phase completion checks
- Frontend starts independently.
- Main pages display correctly.
- Forms validate user input.
- API responses are displayed correctly.
- Layout works at desktop and mobile widths.

---

## Phase 6 — Integration, testing and bug fixing

### Work to complete
1. Configure frontend API base URL to connect to backend.
2. Test complete passenger journey:
   - Search trains.
   - Select schedule.
   - Check availability.
   - Enter passenger details.
   - Create booking.
   - Receive and retrieve PNR.
   - Cancel booking.
3. Test administrator sign-in and management operations.
4. Test invalid input, missing records and unavailable seats.
5. Test duplicate booking and repeated cancellation cases.
6. Verify database seat counts after every booking/cancellation.
7. Test unauthorized access to administrator APIs.
8. Fix issues and repeat failed tests.
9. Check browser console, backend logs and database records.

### Files / deliverables
- `docs/TEST_PLAN.md` with actual test results.
- Fixed frontend and backend code.
- Defect and resolution notes.

### Phase completion checks
- Main passenger and administrator workflows pass.
- No critical booking or seat-count errors remain.
- Frontend and backend work together in local testing.

---

## Phase 7 — Documentation and final college submission

### Work to complete
1. Complete README with prerequisites, setup and run commands for frontend, backend and database.
2. Complete project report in the required college format.
3. Include:
   - Abstract and introduction.
   - Problem statement and objectives.
   - Existing and proposed system.
   - Requirements and technology stack.
   - System architecture and diagrams.
   - Database design and tables.
   - Implementation screenshots.
   - Testing and results.
   - Conclusion and future enhancements.
4. Prepare use-case, data-flow, architecture, sequence/activity and entity-relationship diagrams.
5. Capture genuine screenshots of completed features.
6. Prepare presentation and a step-by-step demonstration.
7. Check repository for secrets, unused files and setup errors.
8. Test setup from a fresh clone.

### Files / deliverables
- Final README and documentation in `docs/`.
- College report, diagrams, screenshots and presentation.
- Final tested source code in GitHub.

### Phase completion checks
- A fresh clone can be configured using the README.
- Required report and presentation are ready.
- Demonstration of the main workflows succeeds.

---

## Project rules

- Frontend and backend must remain separate applications and folders.
- Frontend must never connect directly to PostgreSQL.
- Backend owns validation, business logic, authentication and database access.
- Keep secrets in local environment files; commit only safe example files.
- Use stable, maintained dependencies and compatible versions.
- Do not add real payment integration, live railway integration, microservices or other advanced features unless the project scope is formally changed.
- Commit and test work phase by phase.
- A phase is complete only after its exit checks have been verified.
