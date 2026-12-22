# T6 — Volunteer cannot access admin

| Field | Value |
| --- | --- |
| Test ID | T6 |
| Feature ID | F1 |
| Name | Volunteer redirected from `/admin` |

## Preconditions

- Volunteer logged in (T1).

## Test data

- `qa/test-data/auth/volunteer.json`

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | While logged in as volunteer, navigate to `/admin/donations`. | Redirect to `/volunteers` (role home). Donations page not shown. |