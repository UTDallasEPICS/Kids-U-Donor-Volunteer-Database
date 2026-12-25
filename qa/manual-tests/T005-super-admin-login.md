# T5 — Super admin login

| Field | Value |
| --- | --- |
| Test ID | T5 |
| Feature ID | F1, F19 |
| Name | Super admin lands on super-admin dashboard |

## Preconditions

- QA super admin verified, 2FA off.
- Browser at `/`.

## Test data

- `qa/test-data/auth/super-admin.json`

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Sign in as super admin. | URL `/super-admin`. |
| 2 | Check sidebar. | **Dashboard**, **Promotion**, **Donations**, **Grants**, **Export**, **Volunteers**, **Events**, **Mail** visible. |