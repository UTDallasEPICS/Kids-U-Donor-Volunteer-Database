# T46 — Admin schedules an orientation with a volunteer

| Field | Value |
| --- | --- |
| Test ID | T46 |
| Feature ID | F13, F15 |
| Name | Admin schedules an orientation session |

## Preconditions

- Admin or super admin is logged in.
- At least one volunteer exists in the volunteer list.
- The selected volunteer has an email address.

## Test data

- QA volunteer from `/admin/volunteer`.
- Valid meeting link, for example `https://meet.example.com/qa-orientation`.
- A date within the next 14 days and at least one 30-minute time slot.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin/volunteer`. | Volunteer roster renders with a **Schedule Orientation** button for volunteers without a sent invitation, or **Add Times** for volunteers with one. |
| 2 | Select a volunteer and click **Schedule Orientation**. | Modal opens and identifies the selected volunteer. |
| 3 | Enter a valid meeting link, choose a day within the next 14 days, and select one or more 30-minute time slots. | Selected day and time slots are highlighted; **New slots to add** lists the selections. |
| 4 | Click **Preview Email**. | Email preview opens with the invitation text and selected meeting information. |
| 5 | Review or edit the email, leave **Send email to volunteer** enabled, and click **Send Email**. | Email is sent successfully; the modal shows a success message and the selected slots appear under **Existing slots**. |
| 6 | Close the modal and find the selected volunteer in `/admin/volunteer`. | The volunteer's orientation status shows **Email sent** and the action is now **Add Times**. |
| 7 | Log in as the selected volunteer and open `/volunteers`. | Upcoming Events includes the orientation invitation and the volunteer can choose from the open time slots. |
