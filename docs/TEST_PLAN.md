# SmartRail — Test Plan

## Status
**Initial plan. Execute and record detailed results during Phases 4 and 6.**

## Functional test cases

| ID | Test | Expected result |
|---|---|---|
| TC-01 | Search with valid source, destination and date | Matching schedules are displayed |
| TC-02 | Search with missing fields | Validation message is displayed |
| TC-03 | Search with same source and destination | Search is rejected |
| TC-04 | Search with no matching trains | Clear no-results message is displayed |
| TC-05 | Check availability | Correct availability is displayed |
| TC-06 | Book when seats are available | Booking is created and reference returned |
| TC-07 | Book when seats are unavailable | Booking is rejected; seats do not become negative |
| TC-08 | Retrieve using valid reference and verification | Correct booking details are displayed |
| TC-09 | Retrieve using invalid details | Access is rejected safely |
| TC-10 | Cancel an eligible booking | Booking status and availability are updated |
| TC-11 | Cancel an already cancelled booking | Duplicate cancellation is rejected safely |
| TC-12 | Administrator updates a train | Valid changes are saved |
| TC-13 | Unauthorized user accesses administrator operation | Access is denied |
| TC-14 | Submit invalid passenger details | Server-side validation rejects the request |

## Additional checks
- Database connection failure handling
- Duplicate booking reference prevention
- Repeated booking attempts and seat availability
- Responsive desktop and mobile layout
- Clear error and success messages
- No secrets committed to the repository

## Test result record
For each executed test, record test ID, date, input, expected result, actual result, pass/fail and notes. Mark a test as passed only after execution.
