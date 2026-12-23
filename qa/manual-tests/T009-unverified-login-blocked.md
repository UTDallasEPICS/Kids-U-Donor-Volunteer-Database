# T9 — Unverified email blocked at login

| Field | Value |
| --- | --- |
| Test ID | T9 |
| Feature ID | F1 |
| Name | Unverified user sees verification message |

## Preconditions

- Account exists, `verified` false (stop T8 before clicking email link, or use dedicated test user).

## Test data

- That account email + password

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | On `/`, enter credentials. **Sign In**. | Error/message about email verification; stay on login. No redirect to `/volunteers`. |