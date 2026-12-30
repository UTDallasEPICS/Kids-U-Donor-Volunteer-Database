# T67 — Orientation unavailable or expired slot

| Field | Value |
| --- | --- |
| Test ID | T67 |
| Feature ID | F7, F15 |
| Name | Volunteer cannot confirm an unavailable or expired orientation slot |

## Preconditions

- Admin or super admin has sent an orientation invitation.
- A test invite has no available slots or contains an expired slot.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/volunteers` as the invited volunteer. | Orientation invitation or status is displayed. |
| 2 | Open the slot picker. | Expired/unavailable slots are not selectable, or the UI shows that no open slots remain. |
| 3 | Attempt to confirm an expired/unavailable slot through the UI or API. | Confirmation is rejected and the orientation remains unconfirmed. |
| 4 | Refresh `/volunteers`. | UI continues to show the invite/no-slot or expired state without a false confirmed time. |
