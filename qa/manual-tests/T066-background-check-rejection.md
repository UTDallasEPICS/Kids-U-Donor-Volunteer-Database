# T66 — Reject a pending background check

| Field | Value |
| --- | --- |
| Test ID | T66 |
| Feature ID | F16 |
| Name | Admin rejects a pending background check |

## Preconditions

- Admin or super admin is logged in.
- A volunteer has a pending background check.
- QA email delivery is available.

## Test data

- Rejection reason.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin/background-check/history` and find the pending QA record. | History page lists the record with **Approve** and **Decline** actions. |
| 2 | Click **Decline**, enter the test rejection reason, and confirm. | Record is rejected and the history row shows the rejected/declined status and reason. |
| 3 | Open `/admin/volunteer/background-check`. | Rejected record is no longer in the pending queue. |
| 4 | Open `/volunteers/apply/background-check` as the volunteer and refresh. | Volunteer sees **Not Approved** and the rejected status persists. |
| 5 | Check the volunteer's QA inbox. | Rejection email is delivered with the rejection information. |
