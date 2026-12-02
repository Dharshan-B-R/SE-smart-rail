# SmartRail — Database Design

## Status
**Pending — complete in Phase 3.**

## Candidate entities
These are initial candidates, not a finalized schema:
- Station
- Train
- Schedule
- Passenger
- Booking
- BookingPassenger, if one booking can contain multiple passengers
- Administrator

Payment records are not required unless a payment demonstration is explicitly added to the approved scope.

## Relationships to evaluate
- A train may have multiple schedules.
- A schedule connects a train to a journey date and route.
- A route contains an ordered set of stations.
- A passenger may have multiple bookings.
- A booking belongs to a selected schedule.
- A booking may contain one or more passenger records.

## Design tasks
- Confirm how routes and intermediate stations are represented.
- Define arrival and departure times.
- Decide how seat availability is stored and updated.
- Define primary keys, foreign keys and unique constraints.
- Add suitable validation and deletion rules.
- Normalize the schema and document design choices.

## Required deliverables
- Entity-relationship diagram
- Data dictionary
- Database creation script
- Sample data script
- Tested queries for search, booking lookup and availability

Do not run a destructive database reset script without a backup and explicit confirmation.
