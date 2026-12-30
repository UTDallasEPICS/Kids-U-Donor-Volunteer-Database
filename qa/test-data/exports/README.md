# Export QA expectations

These are source-derived expectations, not evidence that a browser download has passed. Use only fictional QA records. The application exposes only Volunteers, Donors, and Events CSV cards; it does not offer Grant or Donation exports as page features.

## Common file rules

- Volunteer filename: `volunteers_export_<YYYY-MM-DD>.csv`
- Donor filename: `donors_export_<YYYY-MM-DD>.csv`
- Event filename: `events_export_<YYYY-MM-DD>.csv`
- Date convention: execution date in UTC, `<YYYY-MM-DD>`, from `new Date().toISOString().slice(0, 10)`.
- Response: `200`, `text/csv; charset=utf-8`, attachment `Content-Disposition`.
- Ordinary CSV escaping: quote values containing comma, double quote, or newline and double embedded quotes.
- Formula-injection risk: source escaping does not neutralize values beginning `=`, `+`, `-`, or `@`; verify this separately from ordinary CSV escaping.
- Null/blank: source generally exports `null` relations or optional values as an empty string. Boolean fields export `Yes`, `No`, or blank for null where the route implements the nullable boolean helper.
- Dates: `Intl.DateTimeFormat("en-US", { timeZone: "UTC" })` produces US `M/D/YYYY` date text. Source volunteer/deleted and event fixtures must use fixed UTC dates in expected values.

## Expected header rows

Volunteers:

```text
ID,First Name,Middle Initial,Last Name,Email Address,Phone Number,Address,City,State,Zip Code,US Citizen,Drivers License,Reliable Transport,Speaks Spanish,Business or School Name,Volunteer Preference,Preferred Roles,Availability,Locations,Preferred Events,Reference Name,Application Completed,Background Check Completed,Code of Ethics Signed,Abuse/Neglect Report Signed,Personnel Policies Signed,Orientation Completed,Training Modules Completed,Emergency Contact Name,Emergency Contact Relationship,Emergency Contact Phone,Date Submitted
```

Donors:

```text
Donor ID,Donor Type,First Name,Last Name,Email Address,Phone Number,Address,City,State,Zip Code,Organization Name,Communication Preference,Status,Is Retained,Total Donations,Total Donated Amount,Notes
```

Events:

```text
Event ID,Event Name,Description,Schedule,Location Name,Location Address,Location City,Location State,Location Zip Code,Registered Volunteers,Total Attendees
```

## Known donor fixture: provisioned expectation

Import `../imports/donors-valid.csv` once in an approved clean QA environment. It creates exactly two donor records and two linked donations.

Avery Sample:

- Supporter ID: `QA-T112-PERSON`
- Name: `Avery Sample`
- Email: `qa-t112-person@example.invalid`
- Phone: `5550100112`
- Type/status/communication: `SUPPORTER`, `ACTIVE`, `EMAIL`
- Name placement: First Name `Avery`, Last Name `Sample`
- Address fields: blank because the fixture supplies no address
- Organization Name: blank
- Notes: `QA fictional individual, "quoted" note` and expected CSV quote/double-quote reconstruction
- Is Retained: `No` (importer uses the schema default `false`)
- Total Donations: `1`
- Total Donated Amount: `37.41`
- Donation: $37.41, date 2026-12-01, source `CSV_IMPORT`, fund `General Support`, not matching, not anonymous, acknowledgement false

Organization donor:

- Supporter ID: `QA-T112-ORG`
- Organization name: `QA T112 "Community",Group`
- Type/status/communication: `SUPPORTER`, `ACTIVE`, `EMAIL`
- Person First/Last/Email/Phone fields: blank
- Address fields: blank because the importer supplies no address
- Notes: `QA fictional organization`
- Is Retained: `No`
- Total Donations: `1`
- Total Donated Amount: `52.18`
- Donation: $52.18, date 2026-12-02, source `CSV_IMPORT`, fund `General Support`, not matching, not anonymous, acknowledgement false
- Combined fixture donation amount: `89.59`

The donor IDs, donations, and internal IDs are generated and must not be hard-coded. Avery and organization rows must each appear exactly once, and no duplicate export/donation rows may be created by re-import or export.

## Reproducible volunteer fixture specification: not yet provisioned

Coordinate provisioning with Luis; do not modify Luis-assigned tests or assume T41–T52 are available.

- Active volunteer: first name `QA T120`, middle initial `V`, last name `Volunteer,One "Alpha"\nLine`, email `qa-t120-volunteer@example.invalid`, phone `5550100120`, address `120 QA T120 Way, Apt "A"`, city `Test City`, state `TX`, zip `75016`, `usCitizen=true`, `driversLicense=false`, `reliableTransport=true`, `speakSpanish=false`, business/school `QA School`, preference `No preference`, preferred roles JSON `["A","B"]`, availability JSON `["Weekday"]`, locations JSON `["Location A"]`, preferred events JSON `["Event A"]`, application completed true, code/abuse/personnel/orientation/training booleans mix `Yes`/`No`, background check `APPROVED`, emergency contact complete, date submitted UTC 2026-10-01.
- Deleted volunteer: first name `QA T120`, last name `Deleted,One`, email `qa-t120-deleted@example.invalid`, `isDeleted=true`, fixed UTC date 2026-10-02, remaining safe values may be null/blank.
- Expected null/blank: middle initial, optional business, reference, emergency fields export as empty strings when null.
- JSON arrays: join values with `; `.
- Booleans: source nullable helper exports `Yes`/`No`, or blank for null.
- Date Submitted: US UTC date `10/1/2026` and `10/2/2026` for the fixtures above.
- Deleted behavior: no source filter is present in the volunteer export, so a provisioned deleted volunteer should be included unless source changes.

## Reproducible event fixture specification: not yet provisioned

- Event: name `QA T120, "Kickoff"`, description `QA fictional event\nwith newline`, UTC schedule 2026-11-15, location name `QA T120 "Main", Location`, address `120 Export Way`, city `Test City`, state `TX`, zip `75016`.
- Event relations: exactly 2 eventRegistration rows and exactly 3 volunteerAttendance rows in the approved isolated fixture.
- Export: Registered Volunteers `2`; Total Attendees `3`; schedule `11/15/2026`; location fields as listed; empty location fields remain blank if a no-location event is later added.
- Event export order: schedule descending by source; exact row list must use fixture IDs and relation counts rather than assumptions.

## Empty and sensitive-data rules

- Every successful empty export must contain only the exact header row and no data rows.
- Exports contain only the listed documented fields; password, JWT/authentication token, reset/2FA token, SSN, and unrelated account secrets must not appear.
- Do not delete shared stage records. Empty checks require an approved isolated empty environment.

## Safe preparation and cleanup

- Use only fictional `.invalid` emails and synthetic names/addresses.
- Provision volunteer/event fixtures through approved QA setup coordinated with Luis.
- Remove downloaded CSV copies after evidence capture.
- Cleanup order: attendance/registrations before events/locations, and donations before donors; remove only isolated fixture records through approved reset support.
- Clearly keep provisioned fixtures separate from specifications. No real volunteer, donor, event, or client information belongs here.
