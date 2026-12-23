# T23 — Grantor list

| Field | Value |
| --- | --- |
| Test ID | T23 |
| Feature ID | F12 |
| Name | Grantors list loads |

## Preconditions

- Admin logged in.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | **Grants** → **Grantor List** | `/admin/grants/grantor` loads grantor table or empty state. |
| 2 | Navigate to add grantor if UI provides link (`/admin/grants/grantor/add`). | Add form opens. |