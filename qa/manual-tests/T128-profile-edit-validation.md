# T128 — Profile editing and validation

| Field | Value |
| --- | --- |
| Test ID | T128 |
| Feature ID | F2 |
| Name | Edit profile fields and reject invalid values |

## Preconditions

- Stage is deployed; signed-in user owns a dedicated disposable account.
- Required role: any authenticated account owner (`VOLUNTEER`, `ADMIN`, or `SUPER_ADMIN`).
- Record the original name, email, phone, and avatar/link state.
- A second disposable account owns the duplicate email and phone values below. Neither account is shared or used for production data.

## Test data

- Baseline name `QA Profile Updated`; email `qa-t128-<RUN_ID>@example.invalid`; phone `5550100128`.
- Malformed email `not-an-email`; blank full name; blank phone is allowed by the API and is not a negative test.
- Duplicate email and duplicate phone belonging to the second disposable account: email `qa-t128-duplicate-<RUN_ID>@example.invalid`; phone `5550100129`.
- Run-specific values only; restore them to baseline between negative scenarios.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Apply the valid baseline name, email, and phone; Save, reload, and inspect `/api/auth/me`. | Success is shown and all baseline values persist. |
| 2 | Restore the baseline, change only email to the malformed value, and Save. | HTTP 400-format error appears; name, baseline email, and phone remain unchanged in `/api/auth/me` and reload. |
| 3 | Restore the baseline, change only name to blank, and Save. | HTTP 400 name-empty error appears; baseline name, email, and phone remain unchanged. |
| 4 | Restore the baseline, change only email to the second account's duplicate email, and Save. | HTTP 409 conflict appears; neither account is merged and the first account retains baseline email/name/phone. |
| 5 | Restore the baseline, change only phone to the second account's duplicate phone, and Save. | HTTP 409 conflict appears; neither account is modified and the first account retains baseline phone/name/email. |
| 6 | Sign out and sign back in using the baseline email. | Login succeeds with the baseline values. Then verify the original account does not inherit the second account's identity. |
| 7 | Inspect email-change behavior by changing to a new valid run-specific email, Save, and reload. | Current profile API changes `User.email`, person email, and `verified` is not reset or re-verification is not initiated by this route. Record this as the actual behavior; require Caleb confirmation if email changes are intended to trigger reverification. |

## Cleanup

- Restore the original account name, email, phone, and login password through approved QA procedures.
- Restore or remove only the second disposable account according to approved cleanup; do not modify shared personas.
- Sign out and verify login with restored original credentials.

## Known limitations

- A one-word non-empty name is accepted by current server parsing; this case asserts only blank-name rejection.
- Email/phone uniqueness is enforced by a database conflict that the API reports as HTTP 409.
- Existing JWT email claims may remain stale until re-login; verify persisted identity through `/api/auth/me` and login behavior, not cookie contents.
- Reverification is not present in the inspected profile-update source or UI. Treat any expectation of reverification as unconfirmed requirement, not a current passing defect.