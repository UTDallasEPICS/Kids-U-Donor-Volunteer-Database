# T102 — Password-reset token validation

| Field | Value |
| --- | --- |
| Test ID | T102 |
| Feature ID | F1 |
| Name | Invalid, expired, complexity, and reused reset links |

## Preconditions

- Stage is deployed. Two disposable verified QA accounts and a controlled test inbox are available; both accounts have 2FA disabled.
- Required role: signed-out user for the account under test.
- Record original passwords only in the team vault, never in evidence or QA files.

## Test data

- Account A: fresh reset link for malformed, complexity, invalid-token, and consumed-token checks.
- Account B: approved pre-prepared expired reset state. Do not store the token in this file.
- Complexity-negative checklist: no lowercase, no uppercase, no digit, no special character, fewer than 8 characters, and whitespace-containing password.
- Valid complexity baseline: 8+ characters containing uppercase, lowercase, digit, and special character, with no whitespace.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open Account A's fresh reset link, change one token character, enter a valid-complexity password, and submit. | Reset returns HTTP 400 invalid/expired-token response; Account A's original password remains valid. |
| 2 | Open Account A's fresh reset link. For each complexity-negative value in the checklist, submit it independently after restoring the fresh baseline. | Each case returns the password-complexity error and HTTP 400; token remains available and Account A's original password remains valid. |
| 3 | Open Account B's approved pre-prepared expired reset link and enter a valid-complexity password. | Expected HTTP 400 expired-token response; Account B's original password remains valid. |
| 4 | Request a fresh reset link for Account A, complete reset once with the valid-complexity password, then submit the consumed link again. | First submission succeeds and consumes the token; reuse returns HTTP 400; Account A's password is the new password only. |
| 5 | Sign in to Account A with the original password, then the new password. | Original password is rejected; new password succeeds without a 2FA challenge. |

## Cleanup

- Restore both disposable accounts to their approved team-vault passwords through fresh reset requests.
- Remove/expire prepared reset state only through approved QA reset support. Do not write credentials or tokens into QA files.

## Known limitations

- Controlled inbox and approved reset-state preparation are required.
- Execution blocker: expired-token (`Step 3`) must not run until an approved database, fixture, or stage-preparation method exists. The UI cannot create an already-expired token by waiting alone; do not guess or modify product data outside an approved process.
- T10 covers ordinary successful reset. No real passwords or unredacted links belong in evidence.