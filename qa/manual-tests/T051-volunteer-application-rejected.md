# T51 — Volunteer application rejected

| Field | Value |
| --- | --- |
| Test ID | T51 |
| Feature ID | F6, F13 |
| Name | Admin rejects a volunteer application |

## Preconditions

- Admin or super admin is logged in.
- A volunteer application is in `PENDING` status.
- The applicant can sign in and open `/volunteers/apply`.

## Test data

- QA volunteer account with a pending application.
- Rejection reason, for example `Application requirements were not met.`

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin/volunteer/application` and select **Pending**. | The pending application appears in the Pending Applications table with **Approve** and **Reject** actions. |
| 2 | Click **Reject** for the QA volunteer application. | **Reject Application** modal opens with a rejection reason field and **Cancel** / **Reject** actions. |
| 3 | Enter a rejection reason and click **Reject**. | Application is rejected successfully and the admin receives a rejection confirmation. |
| 4 | Select **Rejected**. | The application appears in the Rejected Applications table and is no longer pending. |
| 5 | Log in as the applicant and open `/volunteers/apply`. | Status shows **Not Approved** and the page explains that the application was not approved. |
