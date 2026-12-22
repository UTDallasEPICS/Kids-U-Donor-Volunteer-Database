# T11 — Account settings profile update

| Field | Value |
| --- | --- |
| Test ID | T11 |
| Feature ID | F2 |
| Name | Save profile name and phone |

## Preconditions

- Any role logged in.

## Test data

- Volunteer or admin QA account

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Top bar menu → **Profile Settings**. | `/accountSetting` — heading **Account Settings**. |
| 2 | Change **Full Name** and **Phone Number**. Click **Save Changes**. | Success message “Profile updated successfully!”. |
| 3 | Reload page. | Saved values persist. |