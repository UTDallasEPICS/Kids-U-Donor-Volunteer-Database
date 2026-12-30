# T105 — Donation with existing donor

| Field | Value |
| --- | --- |
| Test ID | T105 |
| Feature ID | F9 |
| Name | Create donation for an existing donor |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Prepare a dedicated disposable donor through **Donors List** → **Add New Donor** with no existing QA donation; do not use a shared stage donor.
- Configure donor thank-you email to a controlled sandbox before creating that donor.

## Test data

- Donor setup: Individual; communication Email; status Active; Retention/Corporate Sponsor false; first `QA T105`, last `Existing <RUN_ID>`, email `qa-t105-<RUN_ID>@example.invalid`, phone `5550100105`, address `1 QA T105 Way`, Test City, TX 75001, Residential.
- Unknown donor email: `qa-t105-missing-<RUN_ID>@example.invalid` (confirm it is absent from Donors List before starting).
- Donation: One-Time, amount `63.27`, method Check, date `2027-01-15`, campaign `QA T105 Winter`, fund `QA T105 General`, recurrence None, source Website, tax-deductible amount `63.27`; Matching/Acknowledgement false.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Record the current donation count and donor row for the prepared donor. Open **Donations** → **Add a Donation**, choose Existing, enter the unknown email, fill the donation values, and select **Add**. | Error alert reports `Donor not found`; donation count is unchanged and no donor with the unknown email appears. |
| 2 | Open Add a Donation again, choose Existing, enter the prepared donor email, fill the same donation values, and select **Add** once. | Success alert appears; no additional donor is created. |
| 3 | Refresh Donations List and filter visually by the unique campaign `QA T105 Winter`. Open the matching row and the donor detail. | Exactly one matching donation exists, shows amount `$63.27`, and is linked to the prepared donor. Donor's donation history contains this donation exactly once; total donor count is unchanged. |

## Cleanup

- Delete the uniquely identifiable donation from detail, verify it is absent after refresh, then delete the disposable donor. Confirm both list counts return to their recorded baselines; remove sandbox email if generated during donor setup.

## Known limitations

- Campaign and Fund are free-text fields, not managed entities. Unknown-email response and unchanged record counts are observable expectations from the existing-donor flow.
