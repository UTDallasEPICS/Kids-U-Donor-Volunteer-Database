# T1 — Volunteer login lands on dashboard

| Field | Value |
| --- | --- |
| Test ID | T1 |
| Feature ID | F1, F3 |
| Name | Logged-in volunteer reaches volunteer dashboard |

## Preconditions

- Stage is deployed and reachable.
- QA volunteer account exists, email is verified, 2FA is off, account is not deactivated.
- Browser is at `/`.
- Volunteer email and password correctly entered in the login form.

## Test data

- `qa/test-data/auth/volunteer.json` (+ password from team vault)

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Enter volunteer email and password. Click **Sign In**. | No error. Browser goes to `/volunteers`. |
| 2 | Read the dashboard. | Heading `Welcome back, Volunteer` is visible. **Total Volunteer Hours** / `hours logged` is visible. Sidebar shows **Dashboard**, **Register For Event**, **Check-In / Out**, and **Apply**. |
