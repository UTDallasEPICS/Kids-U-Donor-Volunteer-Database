# T31 — View Orientations

| Field | Value |
| --- | --- |
| Test ID | T31 |
| Feature ID | F15 |
| Name | Orientation list (admin) |

## Preconditions

- Admin or super admin logged in.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | **Events** → **View Orientations** | `/admin/orientations/view_orientations` — title **View Orientations**. |
| 2 | Orientation list component renders. | Scheduled orientations or empty state; no crash. |