# T028 — View Registrations overview

| Field      | Value                                        |
| ---------- | -------------------------------------------- |
| Test ID    | T028                                         |
| Feature ID | F13, F14                                     |
| Name       | Admin sees exact event registration mappings |

## Preconditions

- Stage is deployed; signed-in verified `ADMIN` or `SUPER_ADMIN`.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Use an isolated fictional event with exactly two dedicated registered volunteers. This test is read-only.

## Test data

- Event: `QA T028 Event <RUN_ID>`, future date/time, location `QA T028 Location`, background-check requirement `Yes` or `No` as provisioned.
- Registered volunteer A: `QA T028 Volunteer A <RUN_ID>` / `qa-t028-a-<RUN_ID>@example.invalid`.
- Registered volunteer B: `QA T028 Volunteer B <RUN_ID>` / `qa-t028-b-<RUN_ID>@example.invalid`.
- No shared accounts or real client records.

## Steps

| Step | Action                                                                    | Expected result                                                                                                                                                                                                 |
| ---- | ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | Open **Volunteers** → **View Registrations** at `/admin/events/overview`. | The breadcrumb/view title includes **View Registrations** and event rows load from `GET /api/events/get`.                                                                                                       |
| 2    | Find `QA T028 Event <RUN_ID>`.                                            | Table maps exactly one event row to that name, date, time, location name/city, registrations `2`, and the provisioned background-check value.                                                                   |
| 3    | Expand/click the event row.                                               | The existing registered volunteers section lists exactly Volunteer A and Volunteer B with matching names/email/phone data supplied by the event-registration relation; no extra or duplicate volunteer appears. |
| 4    | Attempt no edit/delete/action.                                            | Read-only overview remains unchanged; no registration, attendance, volunteer, or event record is created or removed.                                                                                            |

## Cleanup

- No mutations are made by this case. Approved fixture cleanup may remove only the isolated event/registrations/volunteers after the run.

## Scope and overlap

- T028 verifies read-only overview mappings/counts. Luis owns the broader event/registration workflow; this case is additional reconciliation coverage, not a replacement for Luis-assigned tests.
