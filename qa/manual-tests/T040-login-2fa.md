# T40 — Login with 2FA

| Field | Value |
| --- | --- |
| Test ID | T40 |
| Feature ID | F1 |
| Name | 2FA gate after password |

## Preconditions

- Account with 2FA on (T12). Inbox access.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | `/` → correct password only. | `requires2FA`; navigate to verify-2fa or inline prompt. |
| 2 | Enter wrong 6-digit code. | Invalid 2FA error. |
| 3 | Enter code from email within expiry. | Login completes; role home loads. |