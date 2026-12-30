# T012 — Toggle 2FA

| Field | Value |
| --- | --- |
| Test ID | T012 |
| Feature ID | F2, F1 |
| Name | Enable and disable 2FA |

## Preconditions

- Stage is deployed; dedicated QA account (not shared automation volunteer) is signed in, 2FA initially off, and its controlled inbox is accessible.
- Required role: account owner; run separately for each role whose 2FA destination is under test.

## Test data

- Secondary QA user

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | At `/accountSetting`, enable **Two-Factor Authentication**, save if a save action is shown, then reload. | Toggle remains enabled after the account data reloads. A failed save must not be reported as persisted. |
| 2 | Log out and sign in with the disposable user's credentials. | A six-digit verification challenge is required and a code reaches the controlled inbox. |
| 3 | Complete login with the current code. | User reaches the correct role home. |
| 4 | Disable 2FA, reload settings, log out, and sign in again. | Toggle remains off and login completes without a 2FA challenge. |

## Cleanup

- Leave the disposable account's 2FA disabled and log out.

## Known limitations

- Requires controlled inbox access. T103 covers resend/expiry. The toggle currently updates optimistically and does not inspect a non-2xx response; record any mismatch without treating the toggle display alone as persistence.