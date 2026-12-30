# T60 — Duplicate email update is rejected

| Field | Value |
| --- | --- |
| Test ID | T60 |
| Feature ID | F2 |
| Name | Volunteer cannot change profile to another user's email |

## Preconditions

- Volunteer is logged in.
- `/accountSetting` is available.
- A second active account has a known email address.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/accountSetting`. | Current volunteer profile loads. |
| 2 | Enter the second account's email address and click **Save Changes**. | Update is rejected with an email-already-in-use conflict/error. |
| 3 | Refresh `/accountSetting`. | Volunteer profile retains the original email address. |
| 4 | Sign in with the second account. | Second account remains usable and its profile data is unchanged. |
| 5 | Sign in with the first account using the original email. | First account remains usable and retains the original email. |
