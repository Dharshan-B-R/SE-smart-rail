# SmartRail — System Design

## Status
**Phase 2 design completed. Local environment verification remains pending.**

## 1. Architecture

The project uses a simple three-layer architecture with separately maintained frontend and backend applications.

```mermaid
flowchart TD
    P[Passenger / Administrator] --> FE[Frontend<br/>React + TypeScript + Vite]
    FE <-->|REST API / HTTP| BE[Backend<br/>Node.js + Express.js]
    BE <-->|SQL queries / transactions| DB[(PostgreSQL 19)]
```

### Separation rules
- `frontend/` contains only the user interface and API client.
- `backend/` contains API routes, validation, business logic, authentication and database access.
- `database/` contains SQL schema, sample data and database notes.
- The frontend never connects directly to PostgreSQL.
- Frontend and backend have separate package files, scripts, environment files and setup instructions.

## 2. Main components

### Frontend
- Passenger pages: home, train search, results, train details, passenger details, booking confirmation, PNR lookup and booking history.
- Administrator pages: sign-in, dashboard, train management, station management, schedule management and booking records.
- Common components: navigation, forms, tables, alerts and loading indicators.

### Backend
- API routes and controllers.
- Service functions for search, booking and cancellation.
- Validation and error-handling middleware.
- Administrator authentication and authorization.
- PostgreSQL database access.

### Database
Initial entities to be finalized in Phase 3:
- Station
- Train
- TrainStop / RouteStop
- Schedule
- Passenger
- Booking
- BookingPassenger (if multiple passengers are included in one booking)
- Administrator

## 3. Passenger workflow

1. Passenger enters source, destination and journey date.
2. Frontend sends a search request to the backend.
3. Backend validates input and queries PostgreSQL.
4. Backend returns matching schedules and availability.
5. Passenger selects a schedule and enters passenger details.
6. Backend checks availability again and creates the booking in a database transaction.
7. Backend returns a unique PNR/booking reference.
8. Passenger can retrieve or cancel an eligible booking using the required verification.

## 4. Administrator workflow

1. Administrator submits sign-in details through the frontend.
2. Backend verifies credentials.
3. Backend returns an authentication result.
4. Frontend calls protected administrator endpoints.
5. Backend checks permissions before managing trains, stations, schedules or viewing bookings.

## 5. Booking consistency
- The backend must recheck availability at booking time.
- Booking and seat-count updates must happen in one database transaction.
- Cancellation must update booking status and restore availability in a transaction.
- Constraints and transaction-safe queries must prevent overbooking.
- The frontend's displayed availability is informational; the backend is authoritative.

## 6. Development addresses

| Application | Local development address |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:4000 |
| Backend health check | http://localhost:4000/api/v1/health |
| PostgreSQL | localhost:5432 |

These are development defaults and may be changed through environment configuration.

## 7. Diagrams to include in the report
- Use-case diagram
- Context-level data-flow diagram
- Level-1 data-flow diagram
- Architecture diagram
- Booking sequence/activity diagram
- Entity-relationship diagram (Phase 3)
