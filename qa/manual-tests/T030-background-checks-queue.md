# T30 — Background checks pending

| Field | Value |
| --- | --- |
| Test ID | T30 |
| Feature ID | F16 |
| Name | Admin reviews pending BGC |

## Preconditions

- Admin logged in. Pending background check submission on stage (volunteer form or seed).

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | **Volunteers** → **Background Checks** | `/admin/volunteer/background-check`. |
| 2 | Pending list loads. Approve or reject one test record. | Record leaves pending queue; volunteer status updates per product rules. |