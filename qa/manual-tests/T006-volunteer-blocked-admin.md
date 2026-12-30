# T6 — Volunteer cannot access admin

| Field | Value |
| --- | --- |
| Test ID | T6 |
| Feature ID | F1 |
| Name | Volunteer redirected from `/admin` |

## Preconditions

- Volunteer logged in (T1).
- Browser is at `/volunteers` (role home).

## Test data

- `qa/test-data/auth/volunteer.json`

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Loggin as a Volunteer and Dashboard should be visible. | Sidebar shows **Dashboard**, **Register For Event**, **Check-In / Out**, and **Apply**. No admin sidebar items are visible. |
| 2 | While logged in as volunteer, navigate to `/admin/donations`. | Redirect to `/volunteers` (role home). Donations page not shown.