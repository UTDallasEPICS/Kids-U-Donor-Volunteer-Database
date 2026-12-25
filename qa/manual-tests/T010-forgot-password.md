# T10 — Forgot password

| Field | Value |
| --- | --- |
| Test ID | T10 |
| Feature ID | F1 |
| Name | Password reset email requested |

## Preconditions

- Verified account exists. Inbox access for that email.

## Test data

- `qa/test-data/auth/volunteer.json` email (or any verified QA user)

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | On `/`, click **Forgot Password?** | `/forgot-password` loads. |
| 2 | Submit registered email. | Success messaging (generic “if account exists” is OK). |
| 3 | Open reset link from email. | `/verification/reset-password` allows setting new password. |
| 4 | Log in with new password on `/`. | Login succeeds. |