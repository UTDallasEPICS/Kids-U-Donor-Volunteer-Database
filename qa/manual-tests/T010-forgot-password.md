# T010 — Forgot password

| Field | Value |
| --- | --- |
| Test ID | T010 |
| Feature ID | F1 |
| Name | Password reset email requested |

## Preconditions

- Stage is deployed. A verified disposable QA account exists, the browser is signed out, and a controlled inbox is accessible.
- Required role: signed-out account owner for the target account.
- No real or shared account is used.

## Test data

- Registered: dedicated disposable verified QA account email.
- Unregistered: fictional `.invalid` address such as `missing-qa-<RUN_ID>@example.invalid`.
- New password: choose a run-specific password that meets all complexity rules; keep it only in the approved team vault or password handoff tool.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | On `/`, click **Forgot Password?**. | `/forgot-password` loads. |
| 2 | Submit the registered disposable QA email. Record the UI message and HTTP response; do not record a token or password. | Generic success is shown and HTTP 200 contains the neutral account-existence message. |
| 3 | In the same private browser session, submit the unregistered `.invalid` address. Record the UI message and HTTP response. | The response status and neutral message match the registered attempt; the UI does not disclose account existence. |
| 4 | Open the newest reset link for the registered account in the controlled inbox before its one-hour expiry. Set the run-specific new password and submit. | Reset succeeds; token is consumed and completion is reported. |
| 5 | Sign in with the new password. | Login succeeds and routes to the user's role home. |
| 6 | Sign out and attempt login with the previous password. | Previous password is rejected and no authenticated session or role-home redirect is established. |

## Cleanup

- Restore the disposable QA account to an approved team-vault password through a fresh reset flow if needed.
- Remove inbox evidence containing reset links or codes after the run. Never record passwords or tokens in this file or fixtures.

## Known limitations

- Requires a controlled test inbox/mail service. Invalid, malformed, expired, and reused-link cases are covered separately by T102.