# T14 — Log volunteer hours

| Field | Value |
| --- | --- |
| Test ID | T14 |
| Feature ID | F5 |
| Name | Log hours for a registered event |

## Preconditions

- Volunteer registered for at least one event (T13).
- Volunteer logged in (T1).
- At least one registered event exists on stage.


## Test data

- `qa/test-data/auth/volunteer.json`

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Sidebar **Check-In / Out**. | List of registered events; copy mentions clock in/out. |
| 2 | Open an event (navigate to clock-in page). | `/volunteers/check_in_out/clockinPage?eventId=…`. |
| 3 | Use manual check-in/out times OR clock in then clock out. Click **Log Hours**. | Success message; no 500. |
| 4 | Volunteer dashboard **Total Volunteer Hours**. | Hour total increases or reflects logged session (may need refresh). |