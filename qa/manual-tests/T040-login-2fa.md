# T040 — Login with 2FA

| Field | Value |
| --- | --- |
| Test ID | T040 |
| Feature ID | F1 |
| Name | 2FA gate after password |

## Preconditions

- Stage mail service and controlled inbox are available.
- Dedicated verified account with 2FA enabled (T012); do not use a shared automation persona.
- Required role: account's assigned role.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Enter the correct password at `/` and submit. | A six-digit verification challenge is required. Do not include the password or a verification code in evidence. |
| 2 | Before entering a valid code, attempt direct navigation to a protected page and call `/api/auth/me` or another protected read-only API. | Protected page redirects/blocks access and API returns HTTP 401/403; no authenticated role home or protected data is established. |
| 3 | Enter a six-digit code different from the current code in the controlled inbox. | Invalid-code error appears; no authentication cookie, role home, or protected API access is established. |
| 4 | Request resend if necessary, then enter the newest code before expiry. | Login completes to the account's correct role home. `/volunteers` may appear temporarily for SUPER_ADMIN before middleware redirects to `/super-admin`; final destination is `/super-admin`. |
| 5 | Inspect the browser address bar and navigation history after the challenge opens. | The password must not be present. Source currently places email and password in `/verification/verify-2fa` query parameters; this is a security defect. Capture no unredacted URL, password, or code. |

## Cleanup

- Log out; leave the account's 2FA state unchanged (T012 has separate disable/cleanup). Remove inbox evidence containing codes.

## Known limitations

- Controlled email is required. Source-indicated defects: password is placed in the verification URL query string, and SUPER_ADMIN temporarily routes through `/volunteers` before middleware redirects to `/super-admin`. Record them separately from intended passing behavior. T103 covers resend/expiry. No credentials or codes belong in evidence.