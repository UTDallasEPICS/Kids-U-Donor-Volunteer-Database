# T24 — Admin volunteers list

| Field | Value |
| --- | --- |
| Test ID | T24 |
| Feature ID | F13 |
| Name | Volunteers roster |

## Preconditions

- Admin logged in. At least one volunteer record on stage.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | **Volunteers** → **Volunteers List** | `/admin/volunteer` list renders. |
| 2 | click **Add time** | `/admin/volunteer/[id]/times` shows time slots. |
| 3 | click **schedule orientation** | `/admin/volunteer/[id]/schedule` shows schedule. |
| 4 | Open one volunteer detail. | `/admin/volunteer/[id]` shows volunteer data. |