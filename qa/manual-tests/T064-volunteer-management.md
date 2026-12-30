# T64 — Volunteer management edit and persistence

| Field | Value |
| --- | --- |
| Test ID | T64 |
| Feature ID | F13 |
| Name | Admin edits and persists volunteer details |

## Preconditions

- Admin or super admin is logged in.
- A disposable QA volunteer exists.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin/volunteer`, find the QA volunteer, and open their detail page. | `/admin/volunteer/[id]` loads the volunteer's current details. |
| 2 | Change a disposable field, then use **Cancel** or leave without saving. | Unsaved change is not persisted. |
| 3 | Open the detail page again, change valid volunteer fields, and save. | Volunteer details update successfully. |
| 4 | Refresh `/admin/volunteer/[id]` and reopen the volunteer in the roster. | Updated details remain saved and match the roster/detail view. |
