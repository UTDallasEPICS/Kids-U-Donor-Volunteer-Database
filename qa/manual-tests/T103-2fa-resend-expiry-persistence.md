# T103 — 2FA resend, expiry, and persistence

| Field | Value |
| --- | --- |
| Test ID | T103 |
| Feature ID | F1, F2 |
| Name | 2FA state persists and verification codes invalidate |

## Preconditions

- Stage mail service and controlled inbox are available.
- Dedicated disposable account with 2FA initially disabled; record its role home.
- Required role: account owner.

## Test data

- Secondary QA account email and team-vault password.
- Code A: first challenge code.
- Code B: code from the first resend.
- Code C: code for the separate challenge used for expiry. Never paste codes or URLs into evidence.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Enable 2FA in `/accountSetting`, reload, then log out and sign in. | Enabled state persists after reload and sign-in starts code A's challenge. |
| 2 | Receive code A in the controlled inbox, request **Resend**, and receive code B. Submit code A. | Code A is rejected and no authenticated session or role home is established. Source regenerates and overwrites the stored code on resend, so invalidation of A is source-supported. |
| 3 | Submit code B. | Code B is accepted and login completes to the account's expected role home. |
| 4 | Log out, initiate a separate challenge, and receive code C. Keep C open for more than ten minutes, then submit C. | C is rejected because its stored expiry is in the past; no authenticated session or protected data is established. |
| 5 | Request a fresh code and complete verification. | Login succeeds to the account's expected role home. |
| 6 | Disable 2FA, reload `/accountSetting`, log out, and sign in again. | Disabled state persists and no code challenge appears. |

## Cleanup

- Leave 2FA disabled and log out of the disposable account.
- Remove inbox evidence containing codes. Do not record codes or unredacted verification URLs.

## Known limitations

- Controlled inbox access is required. Resend source behavior is to generate a new code and overwrite the previous code/expiry; superseded-code invalidation is passing source behavior. Whether UI copy or a resend cooldown is intended is unconfirmed and must not be inferred as a passing requirement. Expiry waiting is the approved path unless an approved time-advance method exists. T040 separately preserves SUPER_ADMIN destination behavior.