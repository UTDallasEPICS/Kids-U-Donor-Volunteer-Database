# Import and export QA fixtures

These files contain fictional QA values only. Email addresses use the reserved `.invalid` domain. Do not replace them with real donor, grantor, volunteer, or client information.

## Donors

- `donors-valid.csv` has two fictional supporters: Avery Sample and organization `QA T112 "Community",Group`. Parser-supported columns are Supporter Id, Total Contributed, Last Payment Received, Notes, Tags, Anonymous?, First Name/Just First Name, Last Name, Email, Phone, and Organization. It hard-codes donor type SUPPORTER, status ACTIVE, communication EMAIL; each positive total creates one linked donation with type SUPPORTER, source CSV_IMPORT, fund General Support, matching false, anonymous from the row, and acknowledgement false. It does not map addresses, campaigns, payment methods, organization email/phone/contact, or arbitrary guide columns. Expected values and $89.59 aggregate are in `../exports/README.md`.
- Confirm both supporter IDs, Avery's email, and organization name are absent before import. Remove donations before donor rows; remove linked Person/Organization records using approved QA cleanup support if donor deletion does not cascade.
- `donors-mixed.csv` repeats supporter ID `QA-T113-DUPLICATE`. The first row creates one donor/person and a $12 donation; the second create fails on unique supporterId before creating a person or donation. API returns HTTP 200 with imported 1 of 2; UI shows generic success and hides the partial failure. Verify no $24 donation and clean the $12 donation before donor/person.
- `donors-invalid.csv` contains an unterminated quoted field. CSV parsing fails before row processing and must create no donor, person, or donation. The UI may show generic server-error feedback because the API returns `error` while the page reads `message`.

## Grants

- `grants-valid.csv` is the deterministic import fixture; save a disposable copy as `.xlsx` for the current import page. It creates grant name `QA T115 Foundation | QA General`, one organization/grantor, one grant, and one Link attachment. Written Amount maps to requested amount; Amount Awarded maps to awarded amount; LOI Due Date maps to internal proposal due date; Grant Due Date maps to proposal due date; Open-close dates map to proposal summary. Start/end dates remain null. Funder/contact email creates the organization; no representative or grant-to-grantor join is created. Notes and Resources are not imported.
- Re-importing the same fixture updates the same grant by its unique generated name and reuses organization/grantor, but source currently creates a duplicate attachment for the repeated Link. Do not rerun without safe attachment cleanup.
- `grants-skipped-banner.csv` contains a `January 2027` banner row that the parser intentionally skips. Save a copy as `.xlsx`; expected summary is one skipped row and zero created/updated records or attachments.
- The importer reads `Link`; the page's displayed guide uses `Link for grant import`. Preserve that mismatch in test results.
- No deterministic invalid-grant-row fixture is provided: the importer has no row validation contract, and row exceptions depend on database constraints. Do not invent a malformed business row as a guaranteed rejection case.

## Expected records

The fixed fixture IDs make it easy to identify records, but they can only be imported once until cleanup is complete. Expected values are stated in the corresponding manual cases and in the CSV rows. No passwords, credentials, tokens, personal information, or environment values belong in this directory.
