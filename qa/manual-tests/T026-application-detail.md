# T26 — Application detail

| Field | Value |
| --- | --- |
| Test ID | T26 |
| Feature ID | F13 |
| Name | Open single application |

## Preconditions

- Pending application exists.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | From T25, open an application (action/link). | `/admin/volunteer/application/[id]` shows full application answers. |
| 2 | Approve or reject using test-only record (reject requires reason if prompted). | Status updates; applicant sees new status on `/volunteers/apply`. |