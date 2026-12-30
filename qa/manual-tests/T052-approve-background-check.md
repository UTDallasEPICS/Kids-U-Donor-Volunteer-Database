# T52 — Approve a background check

| Field | Value |
| --- | --- |
| Test ID | T52 |
| Feature ID | F16 |
| Name | Admin approves a pending background check |

## Preconditions

- Admin or super admin is logged in.
- A volunteer has submitted a background check that is in `PENDING` status.

## Test data

- QA volunteer with a pending background check.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin/volunteer/background-check`. | Background Checks page renders and lists the pending record with volunteer name, email, submitted date, status, and **Approve** action. |
| 2 | Click **Approve** for the QA volunteer record. | The approve action completes and the record is removed from the pending table. |
| 3 | Refresh `/admin/volunteer/background-check`. | The approved record remains absent from the pending queue. |
| 4 | Open `/admin/background-check/history`. | The approved background check appears in history with its approval status. |
