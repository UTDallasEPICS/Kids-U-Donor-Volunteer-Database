# T54 — Successful email verification

| Field | Value |
| --- | --- |
| Test ID | T54 |
| Feature ID | F1 |
| Name | Volunteer completes email verification |

## Preconditions

- A new volunteer account has been created.
- The verification email contains a valid, unexpired link.
- The account is not yet verified.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open the verification link from the signup email. | `/verification/verify-email?token=...` opens and the email verification request completes. |
| 2 | Wait for the verification page to finish. | Page shows **Email Verified!** and a message that the account was successfully verified. |
| 3 | Wait for the automatic redirect. | Browser redirects to `/` after a few seconds. |
| 4 | Sign in with the newly verified account. | Login succeeds and the volunteer is routed to `/volunteers`. |
| 5 | Open the same verification link again. | API returns a successful `Email already verified` response; verify whether the UI presents this as an already-verified state rather than a failure. |
| 6 | Refresh `/volunteers` after login. | Volunteer session remains valid and the dashboard loads. |
