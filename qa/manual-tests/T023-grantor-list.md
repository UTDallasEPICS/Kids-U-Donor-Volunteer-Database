# T023 — Grantor list

| Field | Value |
| --- | --- |
| Test ID | T023 |
| Feature ID | F12 |
| Name | Grantors list loads |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.

## Test data

- Existing fictional grantor if the list is not empty; no real organization/contact data.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | In the admin sidebar, open **Grants** → **Grantor List** and record current active rows/count. | `/admin/grants/grantor` request succeeds and the table or successful empty result renders. |
| 2 | Select **Add New Grantor**. | Legacy route `/admin/grants/grantor/add` opens. Do not submit or create anything. |
| 3 | Use browser Back to return to Grantor List and refresh. | Active grantor rows/count match the snapshot from Step 1; no grantor was created. T116 tests intended successful persistent creation and records issue #299. |

## Known limitations

- Issue #299: creation from this list entry point is source-indicated not to persist; expected behavior remains persisted creation and refresh visibility. Issue #298: modal scrolling/overflow is covered by T119. Both are deferred until after the Nuxt migration. No search/filter/sort/pagination controls are visible on this list.