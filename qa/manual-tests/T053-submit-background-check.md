# T53 — Volunteer submits a background check

| Field | Value |
| --- | --- |
| Test ID | T53 |
| Feature ID | F6, F16 |
| Name | Volunteer submits a background check |

## Preconditions

- Volunteer is logged in.
- Volunteer does not already have a background-check record.
- The volunteer can access `/volunteers/apply/background-check`.

## Test data

- QA volunteer account.
- Full name, date of birth, address, city, state, ZIP code, county, race, sex, consent, and electronic signature.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/volunteers/apply/background-check`. | Background Check Form renders with personal information, race/gender, certification, and signature fields. |
| 2 | Submit the form with valid values, consent checked, and a matching electronic signature. | Form submits successfully and no generic submission error is shown. |
| 3 | Reload `/volunteers/apply/background-check`. | Page shows the submitted/pending state and does not display a blank form as if nothing was submitted. |
| 4 | Sign out, sign back in as the volunteer, and open `/volunteers/apply/background-check`. | Pending state persists and the same submission remains associated with the volunteer. |
| 5 | Open `/admin/volunteer/background-check` as an admin. | Submitted record appears in the pending queue with volunteer name, email, submitted date, Pending status, and **Approve** action. |
