# T41 — Edit a confirmed orientation

| Field | Value |
| --- | --- |
| Test ID | T41 |
| Feature ID | F15 |
| Name | Edit a confirmed orientation |

## Preconditions

- Admin or super admin is logged in.
- At least one confirmed orientation exists in the system.

## Test data

- QA volunteer with a confirmed orientation.
- A valid meeting link.
- A different available scheduled slot, when available.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin/orientations/view_orientations`. | **View Orientations** page renders and lists confirmed orientations with volunteer, admin host, scheduled time, meeting link, and **Edit** / **Delete** actions. |
| 2 | Find a confirmed orientation and click **Edit**. | **Edit Orientation** modal opens with the current meeting link and scheduled slot selected. |
| 3 | Change the meeting link and, if available, choose a different scheduled slot. Click **Cancel**. | Modal closes and the orientation list retains the original meeting link and scheduled time. |
| 4 | Click **Edit** again, change the meeting link and scheduled slot, then click **Save Changes**. | Modal closes and the orientation list refreshes. The updated meeting link and scheduled time are displayed. |
| 5 | Refresh `/admin/orientations/view_orientations`. | The updated orientation remains listed with the saved meeting link and scheduled time. |
