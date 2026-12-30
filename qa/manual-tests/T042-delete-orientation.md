# T42 — Delete a confirmed orientation

| Field | Value |
| --- | --- |
| Test ID | T42 |
| Feature ID | F15 |
| Name | Delete a confirmed orientation |

## Preconditions

- Admin or super admin is logged in.
- At least one confirmed orientation exists in the system.

## Test data

- QA volunteer with a confirmed orientation.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin/orientations/view_orientations`. | **View Orientations** page renders and lists confirmed orientations with volunteer, scheduled time, meeting link, and **Delete** actions. |
| 2 | Find a confirmed orientation and click **Delete**. | A delete request is sent for the selected orientation. |
| 3 | Wait for the delete action to finish. | The selected orientation is removed from the list and no success or error alert is shown. |
| 4 | Refresh `/admin/orientations/view_orientations`. | The deleted orientation is no longer listed. |

