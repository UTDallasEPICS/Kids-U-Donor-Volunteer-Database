# T112 — Donor import success and persistence

| Field | Value |
| --- | --- |
| Test ID | T112 |
| Feature ID | F10 |
| Name | Import a valid fictional donor CSV |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Confirm supporter IDs `QA-T112-PERSON` and `QA-T112-ORG`, email `qa-t112-person@example.invalid`, and organization name `QA T112 "Community",Group` do not already exist.
- Use a clean QA dataset or an approved data reset; do not run concurrently with T020 or T120.

## Test data

- `qa/test-data/imports/donors-valid.csv` (fictional names, `.invalid` emails, unique supporter ID).

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Record donor and donation counts. Open **Donations** → **Import**, choose `donors-valid.csv`, and select **Import Now** once. | UI shows generic processed/imported success. The API semantics are `imported: 2`, `total: 2`; UI does not show the counts. |
| 2 | Refresh Donors List. Locate Avery Sample by email and the organization by exact name. | Exactly two donor rows are added. Visible list values: Avery Sample / `qa-t112-person@example.invalid` / SUPPORTER / ACTIVE; and `QA T112 "Community",Group` / SUPPORTER / ACTIVE. |
| 3 | Open Avery Sample detail and inspect the authenticated GET `/api/admin/donors/<id>` response in Network tools. | Donor fields: supporterId `QA-T112-PERSON`, communicationPreference EMAIL, totalContributed 37.41, lastPaymentReceived 2026-12-01, notes `QA fictional individual, "quoted" note`, tags `manual-test`, anonymous false. Linked person has Avery Sample, email, phone `5550100112`. |
| 4 | Inspect Avery's donation history/UI and detail GET response. | Exactly one donation: amount 37.41, date 2026-12-01, type SUPPORTER, source CSV_IMPORT, fund General Support, isMatching false, isAnonymous false, acknowledgementSent false. Campaign and paymentMethod are not populated by the importer. |
| 5 | Open the organization donor detail and inspect its authenticated GET response and donation history. | Donor fields: supporterId `QA-T112-ORG`, communicationPreference EMAIL, totalContributed 52.18, lastPaymentReceived 2026-12-02, notes `QA fictional organization`, tags `manual-test`, anonymous false. Organization name is `QA T112 "Community",Group`; no organization contact/address columns are supplied by this CSV. Exactly one $52.18 donation is linked, type SUPPORTER, source CSV_IMPORT, fund General Support, matching/anonymous/acknowledgement false. |
| 6 | Compare record counts and the quoted values from responses. | Donor count +2; donation count +2; donation amount +$89.59. Notes render as `QA fictional individual, "quoted" note`; organization name renders exactly `QA T112 "Community",Group` with embedded comma and quotes intact. |

## Cleanup

- Delete the $37.41 and $52.18 donations first, then the two donors. The importer also creates a Person for Avery and an Organization for the second row; verify related records are removed or use approved QA cleanup support for any orphaned Person/Organization. Confirm counts return to baseline and supporter IDs/emails are absent before rerun.

## Known limitations

- Parser-supported columns are Supporter Id, Total Contributed, Last Payment Received, Notes, Tags, Anonymous?, First Name/Just First Name, Last Name, Email, Phone, and Organization. It does not import addresses, campaigns, payment methods, or arbitrary donor-guide columns. Contribution amounts populate donor total fields and create linked donations. This importer does not send thank-you email.
