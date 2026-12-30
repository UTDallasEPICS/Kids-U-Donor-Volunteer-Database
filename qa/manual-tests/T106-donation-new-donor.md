# T106 — Donation with new donor

| Field | Value |
| --- | --- |
| Test ID | T106 |
| Feature ID | F9, F10 |
| Name | Create donation and new fictional donor |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Configure donation thank-you email to a controlled sandbox that captures only QA messages; otherwise block submission.
- Use both unique fictional donor datasets below, one after the other. Confirm neither email exists before starting.

## Test data

- Individual: type Individual, communication Email, status Active; name `QA T106 Individual <RUN_ID>`; email `qa-t106-individual-<RUN_ID>@example.invalid`; phone `5550100106`; address `1 QA T106 Way`, Test City, TX 75001, Residential.
- Organization alternative: type Business, communication Email, status Active; name `QA T106 Organization <RUN_ID>`; email `qa-t106-org-<RUN_ID>@example.invalid`; phone `5550100107`; address `2 QA T106 Way`, Test City, TX 75001, Commercial.
- Donation: One-Time, amount/tax amount `42.16`, method Check, date `2027-01-16`, campaign `QA T106 Campaign`, fund `QA T106 Fund`, recurrence None, source Website; Matching/Acknowledgement false.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Record donor and donation list baselines. Open **Add a Donation**, choose New, and enter the Individual data. Use donation amount `42.16`, date `2027-01-16`, method Check, campaign `QA T106 Individual <RUN_ID>`, fund `QA T106 Individual Fund`, recurrence None, source Website, tax amount `42.16`; leave Matching/Acknowledgement unchecked. Submit once. | Success feedback appears; sandbox captures any thank-you message. Exactly one Individual donor and one related donation are created. |
| 2 | Refresh Donors List and Donations List. Open the donor and the donation. | Donor type is Individual; name, email, phone, and address match test data. Donation amount is `$42.16`, unique campaign is visible, and donor detail history contains this donation exactly once. Counts each increase by one. |
| 3 | Repeat with the Organization dataset and donation amount `53.29`, date `2027-01-17`, campaign `QA T106 Organization <RUN_ID>`, fund `QA T106 Organization Fund`; keep other donation selections as above. | Exactly one Business donor and one related donation are created. Organization name/email/phone/address match test data; donation is `$53.29`, is linked to that organization donor, and appears once in its donation history. |
| 4 | Refresh both lists and inspect the two run-specific campaigns. | Exactly one donation per campaign and exactly one donor per unique email remain; both branches' data persists. |

## Cleanup

- Delete both donations by their unique campaign values, then delete the Individual and Organization donor records by their unique emails. Verify records are absent and list counts return to recorded baselines; remove captured messages per sandbox policy.

## Known limitations

- This tests intended persistence; report any server/API mismatch without changing expected results.
