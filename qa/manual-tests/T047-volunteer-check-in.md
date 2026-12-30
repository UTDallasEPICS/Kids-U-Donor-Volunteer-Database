# T47 — Volunteer check-in

| Field | Value |
| --- | --- |
| Test ID | T47 |
| Feature ID | F5 |
| Name | Volunteer checks in for a registered event |

## Preconditions

- Volunteer is logged in.
- Volunteer is registered for at least one event.
- The event is available in `/volunteers/check_in_out`.

## Test data

- QA volunteer account.
- One registered event.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/volunteers/check_in_out`. | **Registered Events** page renders and lists the volunteer's registered events. |
| 2 | Select a registered event and click **Clock In / Out**. | `/volunteers/check_in_out/clockinPage?eventId=...` opens and shows **Check In / Check Out** with the selected event context. |
| 3 | Click **Check In**. | Success message shows the current check-in time and the active check-in state for the selected event. |