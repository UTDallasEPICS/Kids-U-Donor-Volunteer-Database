# T55 — Successful password reset

| Field | Value |
| --- | --- |
| Test ID | T55 |
| Feature ID | F1 |
| Name | Volunteer resets a password |

## Preconditions

- A verified volunteer account exists.
- The volunteer can access the account's email.
- The password reset link is valid and unexpired.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/forgot-password`, enter the volunteer email, and submit. | Confirmation says a reset link will be sent if the account exists. |
| 2 | Open the password reset link from email. | `/verification/reset-password?token=...` opens with new-password and confirm-password fields. |
| 3 | Enter matching valid passwords and submit. | Page shows **Password Reset Successful!** and redirects to `/` after a few seconds. |
| 4 | Sign in using the new password. | Login succeeds and the volunteer is routed to `/volunteers`. |
| 5 | Sign out and try the previous password. | Previous password is rejected. |
| 6 | Sign out, request another reset, and try a password that is too short or lacks uppercase/lowercase, number, or special character. | Reset is rejected with the password-rule message; password remains unchanged. |
| 7 | Start a reset, enter different values in the two password fields, and submit. | Page shows **Passwords do not match**; no password change occurs. |
| 8 | Complete a valid reset and open the same reset link again. | Reused link is rejected or cannot reset the password again. |
