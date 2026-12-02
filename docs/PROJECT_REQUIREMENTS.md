# SmartRail — Project Requirements

## 1. Purpose
SmartRail is a college-level railway reservation system demonstrating train search, reservation, booking retrieval and basic railway data management.

## 2. User roles
- **Passenger:** searches trains, enters passenger details, makes a reservation, retrieves a booking and requests cancellation.
- **Administrator:** manages train, station and schedule information and views booking records.

## 3. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Search trains by source, destination and journey date. | High |
| FR-02 | Display matching train and schedule details. | High |
| FR-03 | Display seat availability. | High |
| FR-04 | Collect and validate passenger details. | High |
| FR-05 | Create a booking when seats are available. | High |
| FR-06 | Generate a unique booking reference/PNR. | High |
| FR-07 | Retrieve a booking using its reference and suitable verification. | High |
| FR-08 | Cancel an eligible booking. | High |
| FR-09 | Update seat availability after booking or cancellation. | High |
| FR-10 | Allow an administrator to manage train details. | Medium |
| FR-11 | Allow an administrator to manage station details. | Medium |
| FR-12 | Allow an administrator to manage schedules and seat counts. | Medium |
| FR-13 | Allow an administrator to view booking records. | Medium |

## 4. Non-functional requirements
- Clear and easy-to-use interface.
- Server-side input validation.
- Understandable error messages.
- Secure administrator access.
- Secrets stored outside source code.
- Reliable booking operations that prevent overbooking.
- Maintainable code with clear naming and simple modules.
- Supported technology versions and modern browser compatibility.

## 5. Constraints and assumptions
- This is an academic demonstration, not an official railway service.
- Sample train, station and schedule data will be used unless an approved data source is selected.
- Live railway operator integration is not assumed.
- Real payment gateway integration is outside the initial scope.
- Final technologies will be selected and documented in Phase 2.

## 6. Acceptance criteria
A passenger can search sample trains, make a valid booking, receive a booking reference, retrieve the booking and cancel an eligible booking. An administrator can manage agreed sample railway data. Core workflows pass the documented test plan.
