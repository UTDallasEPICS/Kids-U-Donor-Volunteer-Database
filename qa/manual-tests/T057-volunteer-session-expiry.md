# T57 — Volunteer session expiry

| Field | Value |
| --- | --- |
| Test ID | T57 |
| Feature ID | F1 |
| Name | Expired volunteer session cannot reopen protected pages |

## Preconditions

- Volunteer is logged in.
- QA environment allows the session cookie or JWT to be expired or removed.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/volunteers` and confirm the dashboard is accessible. | Volunteer dashboard loads while the session is valid. |
| 2 | Expire/remove the session and reopen `/volunteers` or another `/volunteers/*` page. | Protected page redirects to `/` with the requested path preserved in the redirect query. |
| 3 | Attempt to call a volunteer API directly after session expiry. | API returns `401 Unauthorized`. |
| 4 | Start editing a profile or other protected form, expire/remove the session, then submit. | Mutation is rejected/redirected to login and no partial or unauthorized update is saved. |
| 5 | Attempt to reopen `/admin` or `/super-admin` with a volunteer session. | User is redirected to `/volunteers`; no protected admin content is displayed. |
| 6 | Log in again with valid credentials. | Login succeeds and the volunteer can reopen the protected page. |
