# SmartRail — API Plan

## Status
**Initial endpoint outline. Exact routes and request formats will be finalized during Phase 2 and implemented in Phase 4.**

The API framework and conventions have not yet been selected.

## Passenger operations

| Purpose | Operation |
|---|---|
| Search trains | Search by source, destination and date |
| View train | Retrieve train and schedule details |
| Check availability | Retrieve available seats for a schedule |
| Create booking | Submit passenger and schedule details |
| Retrieve booking | Retrieve booking using PNR and verification |
| Cancel booking | Cancel an eligible booking |

## Administrator operations

| Purpose | Operation |
|---|---|
| Administrator sign-in | Authenticate administrator |
| Manage stations | List, add, update and deactivate stations |
| Manage trains | List, add, update and deactivate trains |
| Manage schedules | List, add, update and deactivate schedules |
| View bookings | List booking records for administration |

## API conventions
- Use consistent resource naming and HTTP methods.
- Validate incoming data on the server.
- Return appropriate success and error status codes.
- Do not expose passwords or sensitive internal details.
- Protect administrator operations with authentication and authorization.
- Document request and response examples.
- Prevent overbooking through safe database operations.
