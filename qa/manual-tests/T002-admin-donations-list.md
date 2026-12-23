# T2 — Admin opens donations list

| Field | Value |
| --- | --- |
| Test ID | T2 |
| Feature ID | F1, F9 |
| Name | Admin navigates to the donations list |

## Preconditions

- Stage is deployed.
- QA admin account exists, email is verified, 2FA is off.
- Browser is at `/`.

## Test data

- `qa/test-data/auth/admin.json` (+ password from team vault)

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Sign in as admin. | Redirect to `/admin`. |
| 2 | In the sidebar, click **Donations**, then **Donations List**. | URL is `/admin/donations`. |
| 3 | Read the table header. | Columns include Donor Type, Donor, Amount, Date, Campaign, Method, Type. Empty table is acceptable if no donations exist. |
