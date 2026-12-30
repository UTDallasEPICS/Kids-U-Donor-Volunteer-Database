# T116 — Create grantor from Grantor List

| Field | Value |
| --- | --- |
| Test ID | T116 |
| Feature ID | F12 |
| Name | Create grantor from Grantor List and verify persistence |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Use a unique fictional organization and representative email; no related grant may exist.

## Test data

- Primary Contact Name `Taylor Morgan QA T116 <RUN_ID>`; Contact Title `Program Officer`; Email Address `qa-t116-<RUN_ID>@example.invalid`; Phone Number `5550100116`; Mailing Address `16 QA T116 Way, Test City, TX 75016`; Website Link `https://example.invalid/qa-t116-<RUN_ID>`.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Record active grantor count. From Grantor List choose **Add New Grantor**. On `/admin/grants/grantor/add`, open **Select Grantor** and choose **Add New Grantor**. | Legacy page titled **Add a New Grant** opens a modal with the six fields in test data. |
| 2 | Enter all six values and select **Add Grantor**. | Intended behavior: modal closes and one grantor containing the submitted contact/organization fields is persisted. Current source only sets the parent form's local grantor name; no API request occurs. |
| 3 | Navigate away without submitting the parent grant form; return to Grantor List and refresh. | Intended behavior: exactly one matching grantor appears and its detail shows the submitted organization/contact values. Current source indicates no record is created; record this as an issue #299 failure, not a pass. |

## Cleanup

- If a grantor unexpectedly persists, soft-delete it only if disposable and unreferenced; run only where approved cleanup can handle the soft-deleted grantor and related organization/person because there is no UI restore.

## Known limitations

- Issue #299: this path only changes local state; it does not validate required fields or call the grantor API. Intended behavior remains persistent creation from Grantor List. Deferred until after Nuxt migration. T117 covers the API-backed Add a Grant path.