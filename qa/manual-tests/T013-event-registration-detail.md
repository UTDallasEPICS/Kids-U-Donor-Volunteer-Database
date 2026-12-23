# T13 — Register for event (detail page)

| Field | Value |
| --- | --- |
| Test ID | T13 |
| Feature ID | F4 |
| Name | Volunteer completes registration for one event |

## Preconditions

- Volunteer logged in. At least one future event on stage not yet registered for.

## Test data

- `qa/test-data/auth/volunteer.json`

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | **Register For Event** → pick an event → open detail. | URL `/volunteers/registration/event_registration?eventID=…`. |
| 2 | Complete registration on the detail form (answer required fields). Submit. | Success feedback or redirect; no unhandled error. |
| 3 | Return to **Register For Event** list. | That event shows **Registered** badge. |