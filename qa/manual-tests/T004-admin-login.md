# T4 — Admin login → dashboard

| Field | Value |
| --- | --- |
| Test ID | T4 |
| Feature ID | F1, F8 |
| Name | Admin lands on admin dashboard |

## Preconditions

- Stage reachable. QA admin verified, 2FA off, not deactivated.
- Browser at `/`.

## Test data

- `qa/test-data/auth/admin.json`

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Sign in with admin credentials. Click **Sign In**. | URL `/admin`. No error. |
| 2 | Observe dashboard cards. | Grants, donors, and volunteer-related stats render (numbers or `0`). Sidebar shows **Dashboard**, **Donations**, **Grants**, **Volunteers**, **Events**, **Mail**. |