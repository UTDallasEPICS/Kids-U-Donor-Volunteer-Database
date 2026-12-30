# T005 — Super admin login

| Field | Value |
| --- | --- |
| Test ID | T005 |
| Feature ID | F1, F19 |
| Name | Super-admin login and dashboard navigation smoke test |

## Preconditions

- QA super admin verified, 2FA off.
- Required role: `SUPER_ADMIN`.
- Browser at `/`.

## Test data

- `qa/test-data/auth/super-admin.json`

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Sign in as super admin. | URL `/super-admin`. |
| 2 | Check sidebar. | **Dashboard**, **Promotion**, **Donations**, **Grants**, **Export**, **Volunteers**, **Events**, **Mail** visible. |

## Scope

- Login/sidebar smoke test only. User management is covered by T124–T126 and dashboard reporting by T127.

## Cleanup

- Log out. No data changes.