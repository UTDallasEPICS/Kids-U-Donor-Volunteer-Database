# T62 — Edit an event

| Field | Value |
| --- | --- |
| Test ID | T62 |
| Feature ID | F14 |
| Name | Admin edits an event |

## Preconditions

- Admin or super admin is logged in.
- At least one event exists.

## Test data

- Updated event name, description, date/time, and location.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin/events` and click the edit icon for a test event. | **Edit Event** form/modal opens with the current event values. |
| 2 | Change the event details and click **Update Event**. | Event is saved and the modal closes. |
| 3 | Find the event in `/admin/events`. | Event displays the updated name, date/time, location, and description. |
| 4 | Refresh `/admin/events`. | Updated event details remain saved. |
