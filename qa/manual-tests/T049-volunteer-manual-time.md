# T49 — Volunteer manually enters check-in and check-out time

| Field | Value |
| --- | --- |
| Test ID | T49 |
| Feature ID | F5 |
| Name | Volunteer manually logs check-in and check-out time |

## Preconditions

- Volunteer is logged in.
- Volunteer is registered for at least one event.
- The event is available in `/volunteers/check_in_out`.

## Test data

- QA volunteer account.
- One registered event.
- Valid manual check-in and check-out date/time values with the check-out later than the check-in.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/volunteers/check_in_out`, select a registered event, and click **Clock In / Out**. | `/volunteers/check_in_out/clockinPage?eventId=...` opens with the selected event context. |
| 2 | In **Manual Entry**, enter valid check-in date/time and check-out date/time values. | The entered values populate the manual check-in and check-out fields. |
| 3 | Click **Log Hours**. | success message shows the logged hours and the total volunteer hours for the session. |
