# T61 — Create an event

| Field | Value |
| --- | --- |
| Test ID | T61 |
| Feature ID | F14 |
| Name | Admin creates an event |

## Preconditions

- Admin or super admin is logged in.
- A location may exist; location is optional in the form.

## Test data

- Unique event name.
- Future date and time.
- Valid event description.
- Existing location, or leave location blank.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin/events` and click **Create Event**. | Event form/modal opens. |
| 2 | Enter the event name, future date, time, description, and optionally select a location. Click **Create Event**. | Event is saved and the modal closes. |
| 3 | Find the new event in `/admin/events`. | Event appears with the entered name, date/time, location, and description. |
| 4 | Open `/volunteers/registration` as a volunteer. | Future event appears in the available-event list. |
