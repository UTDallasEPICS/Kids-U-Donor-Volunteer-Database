# T58 — Volunteer changes account avatar

| Field | Value |
| --- | --- |
| Test ID | T58 |
| Feature ID | F2 |
| Name | Volunteer uploads and changes an avatar |

## Preconditions

- Volunteer is logged in.
- A valid image smaller than 2 MB is available.
- An invalid or oversized file is available for negative testing.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/accountSetting`. | Account settings loads the current profile photo or initials fallback. |
| 2 | Select a valid JPG, PNG, GIF, or WebP image smaller than 2 MB. | Photo preview updates and a success message is shown. |
| 3 | Refresh `/accountSetting`. | Uploaded avatar remains selected and renders after reload. |
| 4 | Upload a valid file with a different allowed extension. | New avatar replaces the previous avatar and the profile refreshes to show the new image. |
| 5 | Upload an unsupported file through the UI or API test client. | Upload returns/reports a supported-file error and the previous avatar remains unchanged. |
| 6 | Upload a file larger than 2 MB through the UI or API test client. | Upload is rejected with a file-too-large error and the previous avatar remains unchanged. |
| 7 | Attempt an avatar upload with no authenticated session. | Request is rejected with `401 Unauthorized` and no file is stored. |
| 8 | Upload an allowed image exactly at or just below the 2 MB limit. | Request is accepted at the limit/below-limit boundary and the avatar updates. |
