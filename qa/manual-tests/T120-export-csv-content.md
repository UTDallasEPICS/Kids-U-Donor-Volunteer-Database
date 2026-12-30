# T120 — CSV export contents

| Field | Value |
| --- | --- |
| Test ID | T120 |
| Feature ID | F18 |
| Name | Export volunteer, donor, and event CSV data |

## Preconditions

- Stage is deployed; signed-in SUPER_ADMIN or authorized ADMIN direct-route session.
- The donor fixture has been provisioned once in an approved clean QA environment; row-level volunteer/event checks require approved fictional fixtures coordinated with Luis and an isolated environment.
- Required role: `SUPER_ADMIN` or `ADMIN`.
- Execution of deterministic row/empty checks is blocked until fixtures and cleanup/reset are approved.

## Test data

- Donor: import `qa/test-data/imports/donors-valid.csv` once and compare to `qa/test-data/exports/README.md`.
- Volunteer specification: one active `QA T120 Volunteer,One`, one deleted `QA T120 Deleted,One`, plus null/empty fields and values containing comma, double quote, and newline where each fixture is safe.
- Event specification: one event `QA T120, "Kickoff"` with two event registrations and three attendance records, plus a location with comma/quote/newline-capable fictional fields.
- Escaping: fixture text must include ordinary comma, double quote, embedded newline, and empty values.
- Sensitive fields: no passwords, JWTs, SSNs, reset/2FA tokens, or unrelated person/account fields may appear.

## Source filename and response rules

- Volunteers: `volunteers_export_<YYYY-MM-DD>.csv`, `text/csv; charset=utf-8`, UTC date from `new Date().toISOString().slice(0, 10)`.
- Donors: `donors_export_<YYYY-MM-DD>.csv`, same content type and UTC date convention.
- Events: `events_export_<YYYY-MM-DD>.csv`, same content type and UTC date convention.
- Filename date is execution UTC date, not the event or fixture date.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Download Volunteers, Donors, and Events through `/admin/export`. | Each HTTP 200 response has `text/csv; charset=utf-8`, attachment disposition, and the exact filename convention above. |
| 2 | Parse each file in a CSV-aware reader and inspect headers. | Exact source headers in `qa/test-data/exports/README.md` appear once; files parse into the same row/column shape with no malformed extra rows. |
| 3 | Inspect donor output. | Exactly two fixture donors and no duplicates: Avery once, person fields in First/Last/Email/Phone/address fields, one $37.41 donation, 1 total-donation count, and 2026-12-01 date mapping; organization once with `QA T112 "Community",Group`, one $52.18 donation, 1 count, organization name placed only in Organization Name, no person email/phone/address leakage. Blank organization/person fields reconstruct as empty values and IDs are generated. |
| 4 | Verify all applicable donor mappings. | Type/communication/status/retained and notes match source fixture values; Total Donated Amount is fixed to two decimals; total counts are donation relation counts, not fixture supporter totals. No unexported organization contact/address/point-of-contact values are fabricated. |
| 5 | If the volunteer fixture is provisioned, inspect the volunteer export. | Exactly the specified active/deleted fixtures once. JSON preference arrays display semicolon-separated values; nullable middle initial/business/reference/emergency fields are blank; booleans are `Yes`/`No` or blank only for null source values; Date Submitted uses US `M/D/YYYY` UTC formatting. Background Check Completed is `Yes` only for status `APPROVED`, otherwise `No`. The volunteer export does not filter deleted volunteers unless source changes. |
| 6 | Coordinate, without modifying Luis's assigned cases, if future volunteer/event fixtures are added. | Use isolated IDs and approved provisioning; verify row counts, registrations, attendance, location fields, application fields, and status mappings in Luis-coordinated setup. Do not reuse T41–T52 assumptions or alter Luis-owned cases. |
| 7 | If the event fixture is provisioned, inspect the event export. | Exactly one `QA T120, "Kickoff"` event appears with location name/address/city/state/zip, `Schedule` US `M/D/YYYY` UTC date, Registered Volunteers equal exact eventRegistration relation count (`2` in the specification), and Total Attendees equal exact volunteerAttendance relation count (`3` in the specification). |
| 8 | Exercise ordinary CSV escaping. | Comma, quote, and embedded newline fields are quoted and internal quotes are doubled; CSV reader reconstructs exact original values. Empty values export as blank fields, not `null`, `undefined`, or literal text where source uses null/empty. |
| 9 | Inspect formula-injection risk. | Source `escapeCsv` only quotes fields containing comma/quote/newline; values beginning `=`, `+`, `-`, or `@` are not sanitized or prefixed with apostrophe. Record any fixture or real value that spreadsheets may evaluate as a source-indicated formula-injection risk, separately from ordinary CSV escaping. |
| 10 | Empty-dataset export. | Each download returns HTTP 200, the exact header row, and zero data rows; no stale/previous fixture rows appear. Mark blocked if an approved isolated empty environment is unavailable. |
| 11 | Sensitive-field scan. | Exported columns contain only documented headers/values. Passwords, auth/JWT/2FA/reset tokens, SSNs, and unrelated account secrets are absent. |
| 12 | Repeat authorization checks. | T100/T101 and direct endpoint checks cover unauthenticated `401` and role mismatches `403` for `/api/admin/volunteer/export`, `/api/admin/donors/export`, and `/api/admin/events/export`; no protected rows are returned. |

## Cleanup

- Remove downloaded files from shared locations.
- Delete/export fixture data only by approved QA reset: donations before donors, and coordinated volunteer/event cleanup after Luis-approved provisioning.

## Known limitations

- Deterministic row-level and empty-dataset assertions are blocked until approved fixtures and isolation exist.
- The source does not implement formula-injection sanitization.
- Donation/grant export APIs exist but are not user-facing page features and must not be presented as cards.