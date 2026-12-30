# T110 — Create donor records

| Field | Value |
| --- | --- |
| Test ID | T110 |
| Feature ID | F10 |
| Name | Create individual and organization donor records |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Configure donor thank-you email to a controlled sandbox that captures only QA messages; otherwise block creation.
- Use unique fictional contact emails for this run.

## Test data

- Individual: type Individual, communication **Mail**, status **Major Donor**; first name `QA Donor`, last name `Individual <RUN_ID>`; email `qa-donor-individual-<RUN_ID>@example.invalid`; phone `5550100110`; address `1 QA Donor Way`, Test City, TX 75001, Residential; Retention true, Corporate Sponsor false; notes `QA T110 individual`.
- Organization: type **Corporate Sponsor**, communication **Phone**, status **First Time Donor**; name `QA Donor Org <RUN_ID>`; email `qa-donor-org-<RUN_ID>@example.invalid`; phone `5550100111`; website `https://example.invalid/qa-t110`; contact `QA Contact`, title `QA Liaison`; address `2 QA Donor Way`, Test City, TX 75001, Commercial; Retention true, Corporate Sponsor true; notes `QA T110 organization`.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Record donor count. Open **Donors List** → **Add New Donor**. Select Type Individual, enter the individual values, and submit once. | Success alert appears and exactly one row exists for the unique email; type, exact first/last name, email, status, and `$0.00` total are visible. Thank-you mail is captured by sandbox. |
| 2 | Repeat for the organization values, selecting Type Corporate Sponsor; submit once. | Success alert appears and exactly one row exists for its unique email; type, organization name, email, status, and `$0.00` total are visible. Mail is sandbox-captured. |
| 3 | Reload Donors List and open both detail URLs. | Both records persist exactly once. Communication preference, status, notes, Retention, and person/organization/address values render. |
| 4 | Inspect the authenticated donor-detail GET responses in browser Network tools. | Individual `isRetained` is true and `isCorporateSponsor` false; organization `isRetained` and `isCorporateSponsor` are true. Total donor count increased by exactly two; neither donor has donations. |

## Cleanup

- Delete both donors from detail; confirm each disappears from Donors List and its old detail URL returns not-found. Confirm donor count returns to baseline; remove captured mail per sandbox policy.

## Known limitations

- T135 covers required fields. `isCorporateSponsor` is not exposed in donor detail UI; read it from the authenticated detail GET response. Organization detail update behavior is covered by T111 and is source-indicated as potentially incomplete.
