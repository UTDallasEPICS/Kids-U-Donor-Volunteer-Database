# T69 — Invalid check-in and check-out state

| Field | Value |
| --- | --- |
| Test ID | T69 |
| Feature ID | F5 |
| Name | Volunteer cannot complete invalid check-in or check-out states |

## Preconditions

- Volunteer is logged in.
- Volunteer is registered for at least one event.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open the registered event's clock-in page and click **Check Out** without checking in. | UI rejects the action and asks the volunteer to check in first. |
| 2 | In **Manual Entry**, leave a required date/time field blank and click **Log Hours**. | Submission is prevented and required-field feedback is shown. |
| 3 | Enter check-out equal to or before check-in and click **Log Hours**. | Submission is rejected and no attendance record is created. |
| 4 | Open `/admin/volunteer/logs` as an admin. | No invalid attendance record is listed from these attempts. |
