# T7 — Admin cannot access volunteer module

| Field | Value |
| --- | --- |
| Test ID | T7 |
| Feature ID | F1 |
| Name | Admin redirected from `/volunteers` |

## Preconditions

- Admin logged in (T4).

## Test data

- `qa/test-data/auth/admin.json`

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Navigate to `/volunteers/registration`. | Redirect to `/admin`. Volunteer registration not shown. |