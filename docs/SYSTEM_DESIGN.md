# SmartRail — System Design

## Status
**Initial outline. Final diagrams will be added in Phase 2.**

## Logical components
1. Passenger interface
2. Administrator interface
3. Application/backend layer
4. Database layer

The final architecture and technology choices will be recorded in Phase 2.

## Passenger workflow
1. Enter source, destination and journey date.
2. Validate the search details.
3. Find matching trains and schedules.
4. Select a train and check availability.
5. Enter passenger details.
6. Validate availability and create the booking.
7. Return a unique booking reference.
8. Allow retrieval or cancellation of an eligible booking.

## Administrator workflow
1. Sign in.
2. Select a management section.
3. Add or update train, station or schedule information.
4. Validate and save changes.
5. View updated records.

## Diagrams to prepare
- Use-case diagram
- Context-level data-flow diagram
- Level-1 data-flow diagram
- High-level architecture diagram
- Booking activity or sequence diagram

## Design constraints
- Keep the application simple and understandable.
- Avoid microservices and distributed infrastructure.
- Separate passenger and administrator permissions.
- Keep booking and cancellation updates consistent with seat availability.
