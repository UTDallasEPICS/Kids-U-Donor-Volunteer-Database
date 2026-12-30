# T45 — Search volunteer attendance logs

| Field | Value |
| --- | --- |
| Test ID | T45 |
| Feature ID | F13 |
| Name | Admin searches volunteer attendance logs |

## Preconditions

- Admin or super admin is logged in.
- At least two attendance logs exist.
- Logs include volunteers and events with distinct names or email addresses.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin/volunteer/logs`. | Volunteer Clock In/Out Logs page renders with summary cards, search/filter controls, and the attendance log table. |
| 2 | Enter a known volunteer's first or last name in **Search**. | Table updates to show only attendance logs whose volunteer name matches. |
| 3 | Clear **Search**, then enter a known volunteer email address. | Table updates to show only attendance logs for that email address. |
| 4 | Clear **Search**, then enter a known event name. | Table updates to show only attendance logs associated with that event. |
| 5 | Enter text that does not match any volunteer or event. | Table shows the **No attendance logs found** empty state. |
| 6 | Click **Clear Filters**. | Search text is cleared and all available attendance logs are shown again. |