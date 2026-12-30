# T56 — Invalid or expired verification and reset links

| Field | Value |
| --- | --- |
| Test ID | T56 |
| Feature ID | F1 |
| Name | Invalid or expired authentication links are rejected |

## Preconditions

- Test data includes an invalid or expired email-verification token.
- Test data includes an invalid or expired password-reset token.
- The affected accounts remain usable through a valid login or a newly requested link.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/verification/verify-email` without a token. | Verification page shows a verification failure and instructs the user to check the email link. |
| 2 | Open `/verification/verify-email?token=invalid-token` in a new tab. | Verification fails with an invalid-token message; account remains unverified. |
| 3 | Open `/verification/verify-email?token=<expired-token>`. | Verification fails with an expired-token message; account remains unverified. |
| 4 | Open `/verification/reset-password` without a token. | Page shows an invalid or missing reset-token message and disables password fields. |
| 5 | Open `/verification/reset-password?token=invalid-token`, enter matching valid passwords, and submit. | Reset is rejected with an invalid/expired-link error; password remains unchanged. |
| 6 | Open `/verification/reset-password?token=<expired-token>`, enter matching valid passwords, and submit. | Reset is rejected because the token expired; password remains unchanged. |
| 7 | Request a new valid reset link and complete the reset. | New valid link works; old expired/invalid links remain unusable. |
