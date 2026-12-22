# T19 — Add donation form

| Field | Value |
| --- | --- |
| Test ID | T19 |
| Feature ID | F9 |
| Name | Add donation page — anonymous path |

## Preconditions

- Admin logged in.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | **Donations** → **Add a Donation** | `/admin/donations/add` loads. |
| 2 | Select anonymous/general donation mode if offered. Fill minimum required fields (amount, date, type). | Form validates; required errors when empty. |
| 3 | Submit valid donation. | Success or redirect to list; new row appears on **Donations List** or detail reachable. |