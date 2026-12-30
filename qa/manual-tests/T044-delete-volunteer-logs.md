# T44 — Delete volunteer attendance log

| Field | Value |
| --- | --- |
| Test ID | T44 |
| Feature ID | F13 |
| Name | Admin deletes a volunteer attendance log |

## Preconditions

- Admin or super admin is logged in.
- At least one volunteer attendance log exists.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin/volunteer/logs`. | Volunteer Clock In/Out Logs page renders with the summary cards and attendance log table. |
| 2 | Find a log and click **Delete** in its Actions column. | **Delete Attendance Log** confirmation modal opens with a warning that the action cannot be undone. |
| 3 | Click **Cancel**. | Confirmation modal closes and the attendance log remains in the table. |
| 4 | Click **Delete** again, then click **Delete** in the confirmation modal. | The log is removed from the table and the total-hours, volunteer, and session summary cards update. |
| 5 | Refresh `/admin/volunteer/logs`. | The deleted attendance log is no longer listed. |
| 6 | Verify the affected volunteer's totals. | Total hours and session counts no longer include the deleted attendance log. |