# T111 — Edit and delete donor

| Field | Value |
| --- | --- |
| Test ID | T111 |
| Feature ID | F10 |
| Name | Edit, cancel, and delete donor records |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Configure donor thank-you emails to a controlled sandbox; block execution if messages could reach real recipients.
- Create both disposable donors from the data below; do not reuse T110 records.

## Test data

- Individual: type Individual; communication Email; status Active; first `QA T111`; last `Individual <RUN_ID>`; email `qa-t111-individual-<RUN_ID>@example.invalid`; phone `5550100121`; address `11 QA T111 Way`, Test City, TX 75001, Residential; notes `QA T111 original`; Retention false.
- Organization: type Business; communication Email; status Active; name `QA T111 Organization <RUN_ID>`; email `qa-t111-org-<RUN_ID>@example.invalid`; phone `5550100122`; address `12 QA T111 Way`, Test City, TX 75001, ZIP `75002`, Commercial; notes `QA T111 original`; Retention false.
- Edits: individual phone `5550101121`, notes `QA T111 individual edited`, status Major Donor, Retention true. Organization name `QA T111 Organization Edited <RUN_ID>`, email `qa-t111-org-edited-<RUN_ID>@example.invalid`, notes `QA T111 organization edited`.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Record donor count. Create both donors through **Donors List** → **Add New Donor**, using the separate data above. | Exactly one list row exists for each unique email; donor count rises by two. Sandbox intercepts any thank-you emails. Record both detail URLs and IDs. |
| 2 | Edit individual phone, notes, status, and Retention as specified. Wait for **Save** to enable, save, then reload. | All four values persist in donor detail/list; individual donor ID and email remain unchanged. |
| 3 | Edit organization name, email, and notes as specified. Save, then reload detail and list. | Intended behavior is all three changes persist on the same organization donor ID. Current source-indicated PATCH may fail because it updates a person relation; record failure/unchanged values as a defect, not a pass. |
| 4 | On each donor detail, select **Delete** and cancel its confirmation. Refresh Donors List. | Both rows remain present with their existing IDs and unchanged values. |
| 5 | Confirm deletion of the Individual donor. Refresh the list and navigate to its old detail URL. | Donor is absent from list; old detail route shows not-found and detail GET returns donor-not-found. |
| 6 | Confirm deletion of the Organization donor. Refresh the list and navigate to its old detail URL. | Donor is absent from list; old detail route shows not-found and detail GET returns donor-not-found. |

## Cleanup

- If an edit or deletion step fails, preserve IDs and evidence, then remove remaining disposable donations and donors using approved cleanup support. Verify donor count returns to baseline; remove sandbox messages per policy.

## Known limitations

- Source-indicated organization PATCH concern: handler updates a person relation, although organization fields are shown. Intended organization edits must persist; a failure is a defect, not an acceptable result. T135 covers donor required-field UI behavior.
