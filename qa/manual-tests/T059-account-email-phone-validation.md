# T59 — Account email and phone validation

| Field | Value |
| --- | --- |
| Test ID | T59 |
| Feature ID | F2 |
| Name | Volunteer profile validates email and persists phone updates |

## Preconditions

- Volunteer is logged in.
- Volunteer can open `/accountSetting`.
- A valid replacement email and phone value are available.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/accountSetting` and enter an invalid email format. | Browser/API validation rejects the invalid email and the profile is not updated. |
| 2 | Enter a valid email and save changes. | Profile update succeeds and the valid email is stored/displayed. |
| 3 | Refresh `/accountSetting`. | Updated email persists after reload. |
| 4 | Enter a phone value and save changes. | Phone value is stored and remains visible after refresh. |
| 5 | Clear the phone field and save changes. | Phone is cleared without error. |
| 6 | Submit an empty name or email value. | Required/invalid profile field is rejected and the existing profile remains unchanged. |
| 7 | Submit a non-string or malformed API payload for name, email, or phone. | API rejects the malformed value with `400`; no profile change occurs. |
| 8 | Enter a phone value with unusual formatting, letters, or separators. | Verify that the current API stores or rejects the value consistently; document any format limitation rather than assuming phone validation exists. |
