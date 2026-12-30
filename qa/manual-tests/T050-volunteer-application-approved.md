# T50 — Volunteer application approved

| Field | Value |
| --- | --- |
| Test ID | T50 |
| Feature ID | F6, F13 |
| Name | Admin approves a volunteer application |

## Preconditions

- Admin or super admin is logged in.
- A volunteer application is in `PENDING` status.
- The applicant can sign in and open `/volunteers/apply`.

## Test data

- QA volunteer account with a pending application.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin/volunteer/application` and select **Pending**. | The pending application appears in the Pending Applications table with **Approve** and **Reject** actions. |
| 2 | Click **Approve** for the QA volunteer application. | Application is approved successfully and the admin receives an approval confirmation. |
| 3 | Select **Approved**. | The application appears in the Approved Applications table and is no longer pending. |
| 4 | Log in as the applicant and open `/volunteers/apply`. | Status shows **Approved** and the page displays that the application was reviewed and approved. |
