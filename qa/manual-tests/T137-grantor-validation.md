# T137 — Grantor dialog required and email validation

| Field      | Value                                         |
| ---------- | --------------------------------------------- |
| Test ID    | T137                                          |
| Feature ID | F12                                           |
| Name       | Add a Grant dialog validates grantor identity |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Use the API-backed Add a Grant dialog, not the legacy Grantor List add path.
- Confirm organization name and emails below are absent from active Grantor List; use a QA environment with approved cleanup for soft-deleted grantors and related records.

## Test data

- Run suffix `<RUN_ID>` (e.g. `20261230-A`).
- Name: `Taylor Morgan QA T137 <RUN_ID>`; the organization name is the full string and the representative is first name `Taylor`, last name `Morgan QA T137 <RUN_ID>`. Title `Program Officer`; valid email: `qa-t137-<RUN_ID>@example.invalid`; invalid email: `not-an-email`; website: `https://example.invalid/qa-t137-<RUN_ID>`.
- Phone and Address fields appear in the dialog but are not included in the current request; do not treat them as persisted fields.
- Record active grantor count before the negative attempts.

## Steps

| Step | Action                                                                                  | Expected result                                                                                                                                                                                                                                                                                                                                               |
| ---- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | Open **Add a Grant** → **Add New Grantor**. Leave Name empty and enter the valid email. | **Add Grantor** remains disabled; no request is submitted and no organization/representative/grantor is created.                                                                                                                                                                                                                                              |
| 2    | Clear Email and enter the full Name.                                                    | **Add Grantor** remains disabled; no request is submitted and no records are created.                                                                                                                                                                                                                                                                         |
| 3    | Enter the invalid email `not-an-email` with the full Name and select **Add Grantor**.   | Button is enabled because required text is present; API returns HTTP 400 and snackbar error. Active grantor count is unchanged; no matching grantor appears in list or selector. Source validates before organization/representative creation; orphan organization/person rows are not exposed by UI and require approved read-only QA data access to verify. |
| 4    | Replace with the valid email and enter the Title and Website above; submit.             | Exactly one grantor is created; success snackbar appears and it becomes selectable. Defaults sent by this UI are type Foundation, communication Email, recognition N/A, relationship manager N/A.                                                                                                                                                             |
| 5    | Refresh Grantor List and open the new grantor detail; inspect the grantor GET response. | One active organization and one grantor exist for the unique name/email. Organization name/email and websiteLink persist; representative is Taylor / `Morgan QA T137 <RUN_ID>`, title Program Officer, email matches.                                                                                                                                         |

## Cleanup

- Soft-delete the disposable grantor if it has no grant references; verify it leaves active list and selector. API validation runs before organization/representative creation; the UI has no orphan organization/person list. Use approved read-only QA data access if needed to verify related-row counts. Because soft-delete has no UI restore, block unless approved reset can clean related rows safely.

## Known limitations

- Grantor creation from Grantor List is the separate legacy path in T116 and is source-indicated broken by issue #299. This case tests only the API-backed Add a Grant dialog.
