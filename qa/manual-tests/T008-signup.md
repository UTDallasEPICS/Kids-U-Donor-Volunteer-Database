# T8 — Signup new account

| Field | Value |
| --- | --- |
| Test ID | T8 |
| Feature ID | F1 |
| Name | New user can sign up |

## Preconditions

- Stage reachable. Email not already registered.
- Access to verification email (Mailtrap/stage inbox).

## Test data

- Unique email e.g. `qa-signup+<date>@kids-u.org`
- Password meeting rule: 8+ chars, upper, lower, number, special

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/signup`. | Signup form with first name, last name, email, password, confirm password. |
| 2 | Fill all fields with valid data. Submit. | Success state or message indicating verification email sent. No 500 error. |
| 3 | Open verification link from email. | `/verification/verify-email` shows success; account becomes verified. |
| 4 | Sign in on `/`. | User with default `VOLUNTEER` role reaches `/volunteers`. |