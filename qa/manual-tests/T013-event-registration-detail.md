# T13 — Register for event (detail page)

| Field | Value |
| --- | --- |
| Test ID | T13 |
| Feature ID | F4 |
| Name | Volunteer completes registration for one event |

## Preconditions

- Volunteer logged in. At least one future event on stage not yet registered for.
- Browser is at `/volunteers/registration` (role home).

## Test data

- `qa/test-data/auth/volunteer.json`

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | **Register For Event** → pick an event → open detail. | URL `/volunteers/registration/event_registration?eventID=…`. |
| 2 | Complete registration on the detail form (answer required fields). Submit. | Success feedback or redirect; no unhandled error. |
| 3 | Return to **Register For Event** list. | That event shows **Registered** badge. |
| 4 | Register with all valid information | Registration is successful and confirmation message is displayed. |
| 5 | Register with all empty fields | Error feedback: required fields cannot be empty. |
| 6 | Register for the same event. | Error feedback: cannot register twice. |
| 7 | Register for an event that has already passed. | Error feedback: cannot register for past events. |
| 8 | Register for an event that is full. | Error feedback: cannot register for full events. |