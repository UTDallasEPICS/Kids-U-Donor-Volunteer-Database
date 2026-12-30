# T63 — Delete an event

| Field | Value |
| --- | --- |
| Test ID | T63 |
| Feature ID | F14 |
| Name | Admin deletes an event |

## Preconditions

- Admin or super admin is logged in.
- At least one disposable test event exists.
- The test event has no required production registrations.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin/events` and click the delete icon for the test event. | Delete confirmation warning appears and states that registrations will also be removed. |
| 2 | Cancel the confirmation. | Event remains listed and registrations remain unchanged. |
| 3 | Click the delete icon again and confirm. | Event is deleted and removed from `/admin/events`. |
| 4 | Refresh `/admin/events`. | Deleted event remains absent. |
| 5 | Open `/volunteers/registration` as a volunteer. | Deleted event is no longer available for registration. |
