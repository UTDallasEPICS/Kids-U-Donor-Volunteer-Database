# T130 — Required fields and invalid form inputs

| Field | Value |
| --- | --- |
| Test ID | T130 |
| Feature ID | F9 |
| Name | Donation form source-indicated validation |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Use anonymous mode. Record donation-list count before testing; do not submit a valid donation.

## Test data

- Use unique marker text `QA-T130-<RUN_ID>`. Leave Type, Campaign, Fund, Donation Source, and Tax Deductible Amount blank initially. Date and Recurrence have defaults. No minimum amount or checkbox rule is assumed.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open **Donations** → **Add a Donation**, choose Anonymous, note the current donation count, select Type **One-Time**, enter amount `25.00`, and choose method Check. Leave Campaign/Fund/Source blank. | Source marks Campaign/Fund/Source as required text/dropdown fields; when touched empty, validation errors appear and **Add** remains disabled. This documents UI behavior only, not confirmed business policy. |
| 2 | Enter Campaign `QA-T130-<RUN_ID>`, leave Fund and Source blank, and inspect **Add**. | Source-indicated required errors remain and Add stays disabled. Do not force-submit or bypass the UI. |
| 3 | Change Type to **In-Kind**, enter item `QA T130 sample item`, and inspect the form. | Item(s) replaces Payment Method and is source-marked required; no minimum amount, checkbox, or Campaign/Fund business rule is asserted. |
| 4 | Select **Cancel** and refresh Donations List; search for `QA-T130-<RUN_ID>`. | No donation containing the marker exists and donation count matches the starting baseline. |

## Cleanup

- Cancel to `/admin/donations`; no record should be created.

## Clarification required

- The UI visually marks Campaign and Fund required, but Caleb/KidsU must confirm whether both are business-required. The Date picker has no React Hook Form required rule; Matching/Acknowledgement checkboxes have visual required markers but no validation rules. Currency input converts blank input to zero. Do not infer minimum amounts, checkbox requirements, or server-side rejection from this test.
