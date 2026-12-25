# T12 — Toggle 2FA

| Field | Value |
| --- | --- |
| Test ID | T12 |
| Feature ID | F2, F1 |
| Name | Enable and disable 2FA |

## Preconditions

- Dedicated QA account (not shared automation volunteer). 2FA initially off.

## Test data

- Secondary QA user

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | `/accountSetting` → enable **Two-Factor Authentication** toggle. | Toggle on; no hard error. |
| 2 | Log out. Log in again on `/`. | Redirect or prompt for 2FA (`/verification/verify-2fa` or code entry). Email receives 6-digit code. |
| 3 | Complete login with code. | Lands on role home. |
| 4 | Disable 2FA in account settings. | Next login does not require 2FA. |