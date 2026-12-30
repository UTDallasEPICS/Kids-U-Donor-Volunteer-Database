# T007 — Admin cannot access volunteer module

| Field | Value |
| --- | --- |
| Test ID | T007 |
| Feature ID | F1 |
| Name | Admin blocked from volunteer module |

## Preconditions

- Stage is deployed; signed-in verified QA ADMIN with 2FA off.
- Required role: `ADMIN`.

## Test data

- `qa/test-data/auth/admin.json`

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Navigate to `/volunteers/registration`. | Redirect to `/admin`. Volunteer registration not shown. |

## Cleanup

- Log out. No data changes.