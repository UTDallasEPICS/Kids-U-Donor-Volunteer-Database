# T70 — Volunteer hours edit recalculation

| Field | Value |
| --- | --- |
| Test ID | T70 |
| Feature ID | F13 |
| Name | Admin edits volunteer hours and recalculates totals |

## Preconditions

- Admin or super admin is logged in.
- At least one volunteer attendance log exists.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin/volunteer/logs` and note the selected log's times, hours, and total-hours summary. | Current attendance values and summary are visible. |
| 2 | Click **Edit**, change the check-in/check-out times to a valid range, and save. | Log updates and calculated hours reflect the new time range. |
| 3 | Verify the total-hours summary. | Summary updates to include the recalculated hours. |
| 4 | Refresh `/admin/volunteer/logs`. | Updated times, hours, and summary remain correct after reload. |
