# T135 — Donor required fields

| Field      | Value                                     |
| ---------- | ----------------------------------------- |
| Test ID    | T135                                      |
| Feature ID | F10                                       |
| Name       | Donor form blocks missing required fields |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Configure donor thank-you mail to a controlled sandbox before clicking **Add**; block execution otherwise because incomplete form validation could allow an unexpected submission.

## Test data

- Individual: type Individual; communication Email; status Active; first name `QA T135`; last name `Individual <RUN_ID>`; email `qa-t135-<RUN_ID>@example.invalid`; phone `5550100135`; address line 1 `1 QA T135 Way`, city `Test City`, state `TX`, ZIP `75001`, address type Residential.
- Organization variant: type Business; communication Phone; status First Time Donor; name `QA T135 Organization <RUN_ID>`; email `qa-t135-org-<RUN_ID>@example.invalid`; phone `5550100136`; address `2 QA T135 Way`, Test City, TX 75001, ZIP `75003`, Commercial; notes `QA T135 organization`; Retention/Corporate Sponsor false.

## Steps

| Step | Action                                                                                                                                                                                                                            | Expected result                                                                                                    |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 1    | Record donor-list count. Open Donors List → Add New Donor. Select Communication Preference Email and Status Active; leave First Name, Last Name, Email, Address Line 1, City, State, ZIP, and Address Type blank. Select **Add**. | Submit is blocked and required-field messages appear; no donor is created and count is unchanged.                  |
| 2    | Fill all listed required values except Last Name and select **Add** again.                                                                                                                                                        | Last Name is identified as required and no request is submitted.                                                   |
| 3    | Enter Last Name `Sample`; change Email to `not-an-email`.                                                                                                                                                                         | No email-format error is defined by source; observe whether Add enables, but do not submit.                        |
| 4    | Select Cancel, reopen Add New Donor, choose Business, set communication Phone and status First Time Donor; leave Organization Name/Email and Address Line 1/City/State/ZIP/Address Type blank, then select Add.                   | Required errors appear for missing organization/address inputs; no donor is created and count remains at baseline. |
| 5    | Select Cancel.                                                                                                                                                                                                                    | Returns to Donors List; no donor is created.                                                                       |

## Cleanup

- No persisted data. If an accidental record is created, remove it only after capturing its ID.

## Known limitations

- The shared form control does not apply HTML email input type or email-format rules. Treat format validation as a requirement for Caleb to confirm, not as an existing behavior.
