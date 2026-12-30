# T48 — Volunteer check-out

| Field | Value |
| --- | --- |
| Test ID | T48 |
| Feature ID | F5 |
| Name | Volunteer checks out for a registered event |

## Preconditions

- Volunteer is logged in.
- Volunteer is registered for at least one event.
- Volunteer has an active quick check-in started with T47 on the same clock-in page.

## Test data

- QA volunteer account.
- One registered event with an active check-in.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Continue on the clock-in page from T47. | The active check-in state and selected event remain visible. |
| 2 | Click **Check Out**. | Success message shows the current check-out time and the elapsed volunteer hours. |
| 3 | Open `/admin/volunteer/logs` as an admin. | A new attendance log exists for the volunteer and event with check-in/check-out times and calculated hours. |
| 4 | Open `/volunteers` as the volunteer. | Dashboard volunteer-hour totals reflect the newly logged session after refresh. |
