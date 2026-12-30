# T65 — Volunteer application duplicate and reapplication behavior

| Field | Value |
| --- | --- |
| Test ID | T65 |
| Feature ID | F6, F13 |
| Name | Volunteer application duplicate and reapplication behavior |

## Preconditions

- QA volunteer account is available.
- A known application state can be set to PENDING, APPROVED, or REJECTED.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/volunteers/apply` with a PENDING application. | Pending state is shown and duplicate submission is not silently accepted. |
| 2 | Open `/volunteers/apply` with an APPROVED application. | Approved state is shown and a duplicate application is blocked or clearly not available. |
| 3 | Open `/volunteers/apply` with a REJECTED application and use **Submit a New Application**. | A new application form opens and a new submission is handled according to the product rule. |
| 4 | Submit the replacement application and refresh `/volunteers/apply`. | New application status persists and matches the current admin review state. |
