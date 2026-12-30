# T117 — Create grantor from Add a Grant

| Field | Value |
| --- | --- |
| Test ID | T117 |
| Feature ID | F11, F12 |
| Name | Create grantor from grant form |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Use unique fictional organization/contact values with a run-specific suffix; confirm the organization name and email are absent before creating it.

## Test data

- First and Last Name `Taylor Morgan QA T117 <RUN_ID>`; Title `Program Officer`; Email `qa-t117-<RUN_ID>@example.invalid`; Website Link `https://example.invalid/qa-t117-<RUN_ID>`.
- Phone and Address are visible in the dialog but are not included in its current API request; do not assert persistence for those inputs.
- organization name is the full string, representative first name is `Taylor`, and representative last name is `Morgan QA T117 <RUN_ID>`.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Record active grantor count. Open **Add a Grant** → **Add New Grantor**. Enter the listed name, title, email, and website, then select **Add Grantor**. | Success snackbar appears; active count increases by one. Organization name/email and websiteLink match; representative first name is Taylor, last name is `Morgan QA T117 <RUN_ID>`, title and email match. |
| 2 | Reopen the Grantor selector, refresh Grantor List, and open the new grantor detail. | Exactly one row for the new organization appears in selector/list after refresh; grantor detail GET confirms organization/representative values persist. |

## Cleanup

- Soft-delete the disposable grantor if no grant references it; verify active count returns to baseline and it leaves list/selector. Because there is no UI restore and related rows remain, block execution unless approved reset is available.

## Known limitations

- Add a Grant maps name, title, email, and websiteLink. Visible Phone and Address fields are not sent; confirm with Caleb whether they are intended to persist. This is separate from issue #299. Modal scrolling is tested in T119.