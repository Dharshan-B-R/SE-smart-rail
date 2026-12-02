# SmartRail — API Plan

## Status
**Phase 2 API outline completed. Endpoints will be implemented in Phase 4.**

Base URL: `http://localhost:4000/api/v1`

The React frontend communicates with the Node.js/Express backend using JSON over HTTP. The frontend does not access PostgreSQL directly.

## General conventions
- Use nouns for resource paths and standard HTTP methods.
- Use JSON request and response bodies.
- Validate all data on the backend.
- Return suitable HTTP status codes and a consistent error structure.
- Protect administrator endpoints.
- Never return password hashes or sensitive internal details.

## Passenger endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/trains/search` | Search by source, destination and journey date |
| GET | `/trains/:trainId` | Retrieve train details |
| GET | `/schedules/:scheduleId/availability` | Check seat availability |
| POST | `/bookings` | Create a booking |
| GET | `/bookings/:pnr` | Retrieve booking using required verification |
| POST | `/bookings/:pnr/cancel` | Cancel an eligible booking |

## Administrator endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/admin/auth/login` | Administrator sign-in |
| POST | `/admin/auth/logout` | End administrator session/token |
| GET | `/admin/trains` | List trains |
| POST | `/admin/trains` | Add a train |
| PATCH | `/admin/trains/:trainId` | Update train details |
| GET | `/admin/stations` | List stations |
| POST | `/admin/stations` | Add a station |
| PATCH | `/admin/stations/:stationId` | Update station details |
| GET | `/admin/schedules` | List schedules |
| POST | `/admin/schedules` | Add a schedule |
| PATCH | `/admin/schedules/:scheduleId` | Update schedule details |
| GET | `/admin/bookings` | View booking records |

## System endpoint

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Check whether the backend service is running |

## Initial response conventions

Success response:
```json
{
  "success": true,
  "data": {}
}
```

Error response:
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please check the submitted details."
  }
}
```

The exact request fields and response data structures will be documented alongside the implementation in Phase 4.
