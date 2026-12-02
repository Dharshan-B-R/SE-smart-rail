# SmartRail

A college-level railway reservation system project.

## Project status
**Phase 1 — Foundation and planning**

This repository is being built from the beginning. Technology and architecture decisions will be documented before implementation.

## Project goals
- Search trains by source, destination and journey date.
- View train and seat availability.
- Enter passenger details and create a booking.
- View booking details using a PNR.
- Cancel a booking.
- Provide basic administrator features for managing railway data.

## Project structure

The frontend and backend are separate applications with separate source code, dependencies and setup instructions.

```text
SE-smart-rail/
├── frontend/       # User interface only
├── backend/        # Server-side logic and API only
├── database/       # Database schema and sample data
├── tests/          # Test cases for the project
├── docs/           # Requirements, design and project documents
├── README.md
└── .gitignore
```

### Separation rules
- Frontend code must not contain database credentials or connect directly to the database.
- Backend code owns business logic, validation, authentication and database access.
- Frontend communicates with backend through documented API endpoints.
- Frontend and backend maintain separate dependency files and setup instructions.
- Shared API request/response formats are documented, not implemented by mixing frontend and backend code.

## Planned development phases
1. Requirements and project foundation
2. Technology selection and system design
3. Database design
4. Backend development
5. Frontend development
6. Integration and testing
7. Documentation and final college submission

## Project principles
- Use actively maintained, supported technologies.
- Keep the design understandable and suitable for a college project.
- Do not add unnecessary enterprise-level complexity.
- Store configuration and secrets outside source code.
- Test each phase before moving to the next.

## Getting started
Separate frontend and backend setup instructions will be added after the technology stack and project structure are finalized.

## Contributors
- B R Dharshan
