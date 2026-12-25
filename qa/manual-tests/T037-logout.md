# T37 — Logout

| Field | Value |
| --- | --- |
| Test ID | T37 |
| Feature ID | F1 |
| Name | Logout clears session |

## Preconditions

- Any role logged in.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Top bar → **Logout**. | Lands on `/` login. |
| 2 | Navigate to `/volunteers` or `/admin`. | Redirect to `/` (unauthenticated). |