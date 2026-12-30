# T43 — Edit volunteer attendance log

| Field | Value |
| --- | --- |
| Test ID | T43 |
| Feature ID | F13 |
| Name | Admin edits a volunteer attendance log |

## Preconditions

- Admin or super admin is logged in.
- At least one volunteer attendance log exists.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin/volunteer/logs`. | Volunteer Clock In/Out Logs page renders with the summary cards and attendance log table. |
| 2 | Find a log and click **Edit** in its Actions column. | **Edit Attendance Log** modal opens with the current check-in time, check-out time, and hours worked populated. |
| 3 | Change one or more values, then click **Cancel**. | Modal closes and the table retains the original attendance values and hours. |
| 4 | Click **Edit** again, change the check-in/check-out values or hours worked, then click **Save Changes**. | Modal closes and the table updates the selected attendance record. The total-hours summary refreshes. |
| 5 | Refresh `/admin/volunteer/logs`. | The updated attendance values remain listed after the page reload. |
| 6 | Verify the affected volunteer's total hours. | The summary and volunteer-hour totals reflect the saved edit. |