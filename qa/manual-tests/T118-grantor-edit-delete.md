# T118 — Edit and delete grantor

| Field | Value |
| --- | --- |
| Test ID | T118 |
| Feature ID | F12 |
| Name | Edit, cancel, and soft-delete grantor |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Provision a dedicated disposable grantor with no grant references through the API-backed **Add a Grant** dialog. Use approved QA cleanup because delete is soft-delete with no UI restore.

## Test data

- Setup name `Jordan QA T118 Foundation <RUN_ID>`; the organization name is the full string and the representative is first name `Jordan`, last name `QA T118 Foundation <RUN_ID>`. Title `Program Officer`; email `qa-t118-<RUN_ID>@example.invalid`; website `https://example.invalid/qa-t118`. Record grantor ID. No grant references this grantor.
- Edits: organization name `QA T118 Foundation Edited <RUN_ID>`, organization email `qa-t118-org-edited-<RUN_ID>@example.invalid`, website `https://example.invalid/qa-t118-edited`, communication preference Phone, relationship manager `QA Manager Edited`.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open grantor detail, edit the organization/grantor fields above, wait until **Save** is enabled, Save, and reload. | Organization name/email/website, communication preference, and relationship manager persist. Inspect grantor GET response to verify representative name/title/email remain unchanged; detail UI exposes no representative edit controls. |
| 2 | Wait until **Delete** is enabled, choose Delete, and cancel browser confirmation. Refresh list/detail. | Grantor remains active and edits remain persisted. |
| 3 | Choose Delete again and confirm. Refresh Grantor List and Add a Grant selector. | Grantor is soft-deleted (`deletedAt` set) and absent from both active list and selector; it is not permanently deleted. |

## Cleanup

- Soft-deleted grantors cannot be restored in the UI. Keep this in an isolated QA dataset or use approved reset support; block execution unless cleanup is available. If deletion fails, preserve ID/evidence and restore original values.

## Known limitations

- Grantor deletion is soft-delete. Verify exclusion from active Grantor List and Add a Grant selector. Do not assume physical deletion or test against a grantor referenced by other data. Representative/contact fields are read-only/not editable here.