# T39 — Deactivated account login

| Field | Value |
| --- | --- |
| Test ID | T39 |
| Feature ID | F1, F19 |
| Name | Deleted user cannot authenticate |

## Preconditions

- User soft-deleted (T36 step 2) OR pre-seeded deactivated account.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Login with deactivated credentials. | 403-style message; no JWT session; no redirect to module home. |