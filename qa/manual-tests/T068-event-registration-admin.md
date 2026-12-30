# T68 — Admin views event registrations

| Field | Value |
| --- | --- |
| Test ID | T68 |
| Feature ID | F14 |
| Name | Admin views registrations for an event |

## Preconditions

- Admin or super admin is logged in.
- One event has at least one registered volunteer.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin/events/overview`. | Event registrations page renders. |
| 2 | Find the event with registrations and open its registration details. | Registered volunteer names and registration details are listed. |
| 3 | Refresh `/admin/events/overview`. | Registration details remain correct and match the event's current registrations. |
