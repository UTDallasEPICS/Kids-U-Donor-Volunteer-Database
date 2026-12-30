# T115 — Grant import results

| Field | Value |
| --- | --- |
| Test ID | T115 |
| Feature ID | F11 |
| Name | Grant import mappings, banner skip, and re-import |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Spreadsheet application available to save the CSV fixture as `.xlsx`, matching the page's file picker.
- Use a clean QA dataset; fixture organization, grantor, grant name, and link attachment must not already exist.
- Block execution unless approved cleanup can remove grants, attachments, grantors, and organizations created by this import.

## Test data

- `qa/test-data/imports/grants-valid.csv` and `grants-skipped-banner.csv`; save disposable copies as `.xlsx` before upload. Do not edit the fixture values for the first import.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Record counts for organizations, active grantors, grants, and attachments. Open **Grants** → **Import** and upload the `.xlsx` copy of `grants-valid.csv`. | Page shows generic processed/imported success only. Source API summary should report organizationsCreated 1, grantorsCreated 1, grantsCreated 1, grantsUpdated 0, attachmentsCreated 1, skippedRows 0, errors 0. |
| 2 | Refresh Grants List and inspect the created grant row/detail. | Exactly one grant named `QA T115 Foundation | QA General`; status Planned; amountRequested $1,250 (Written Amount); amountAwarded $500; purpose General; quarter `Q4 2026`; fundingArea `QA General`; useArea `QA Program`; internalOwner `QA Owner`; fundingRestriction `QA fictional restriction`; internalProposalDueDate 2026-11-01 (LOI Due Date); proposalDueDate 2026-11-30 (Grant Due Date); startDate/endDate null; proposalSummary `Open-close: 2026-10-01 - 2026-12-31`; applicationType Email. One attachment URL: `https://example.invalid/qa-grant-t115`. |
| 3 | Open Grantor List and the grantor detail for the new organization. | Exactly one active organization `QA T115 Foundation`, email `qa-t115@example.invalid`; one grantor type Foundation, communication Email, recognition None, manager Unassigned. No representative is created, and no RepresentativeGrant relationship connects grant to grantor. |
| 4 | Re-import the identical `.xlsx` once and capture the POST summary in Network tools. Inspect grant and attachment data using approved QA readback. | Page still shows generic success. Summary: organizationsCreated 0, grantorsCreated 0, grantsUpdated 1, grantsCreated 0, attachmentsCreated 1, skippedRows 0, errors empty. Grant count remains one and grant values update to fixture values. A second identical-Link attachment appears; record as source-indicated duplicate behavior, not intended deduplication. |
| 5 | Record counts, then upload `.xlsx` made from `grants-skipped-banner.csv`. | UI again shows generic success. API summary should report totalRowsProcessed 1, skippedRows 1, all create/update/attachment counts 0, errors 0; no organization, grantor, grant, or attachment is added. |

## Cleanup

- The UI has no attachment deletion control. Use approved QA cleanup to delete both attachment rows, then grant, soft-delete the grantor, and remove orphaned organization data if supported. Block execution/re-import unless this cleanup is guaranteed.

## Known limitations

- UI generic success is distinct from the hidden API summary and does not prove row-level success. Parser reads `Link`; page guide says `Link for grant import`. Notes/Resources do not create attachments; importer does not create grant-representative links. No invalid-row fixture is added because row rejection depends on database constraints, not deterministic importer validation. Re-import duplicate attachment is source-indicated; do not treat it as intended behavior.