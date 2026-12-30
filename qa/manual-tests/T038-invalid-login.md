# T038 — Invalid credentials

| Field      | Value                                   |
| ---------- | --------------------------------------- |
| Test ID    | T038                                    |
| Feature ID | F1                                      |
| Name       | Bad password and unknown email rejected |

## Preconditions

- Stage is deployed; private browser window at `/` has no active session.
- Required role: unauthenticated.

## Test data

- Existing disposable QA email with a deliberately incorrect password.
- Unregistered fictional `.invalid` email and a deliberately incorrect password.
- Do not include any real password or credential in evidence.

## Steps

| Step | Action                                                                      | Expected result                                                                                                                                                                |
| ---- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1    | Enter the valid QA email and wrong password, then select **Sign In**.       | HTTP 401 invalid-credentials response or equivalent generic UI error; remain at `/`; no authentication cookie or role-home redirect is established.                            |
| 2    | Enter the unknown `.invalid` email and a password, then select **Sign In**. | The same generic invalid-credentials class is returned (HTTP 401 in source); no account-enumeration detail, stack trace, authentication cookie, or role-home redirect appears. |

## Cleanup

- No data changes; close the private window.

## Known limitations

- Wrong-password and unknown-email responses should remain equivalently generic. `/api/auth/login` explicitly returns `Invalid email or password` for both cases.
