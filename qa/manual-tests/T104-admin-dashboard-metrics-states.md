# T104 — Admin dashboard metrics and states

| Field | Value |
| --- | --- |
| Test ID | T104 |
| Feature ID | F8 |
| Name | Admin dashboard metrics match controlled records |

## Preconditions

- Execution is blocked until an approved isolated QA dataset and cleanup/reset mechanism exist.
- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Do not delete or modify shared stage records.

## Controlled dataset

Create only fictional records in the approved isolated dataset:

- 5 active volunteers: `QA T104 Volunteer 01` through `QA T104 Volunteer 05`; 2 deleted volunteers: `QA T104 Deleted 01` and `QA T104 Deleted 02` with `isDeleted=true`.
- 4 donors: 4 fictional donor records.
- 4 grants: names `QA T104 Pending Lower`, `QA T104 Pending Title`, `QA T104 Planned`, `QA T104 Awarded`.
  - `QA T104 Pending Lower`: status exactly `pending`.
  - `QA T104 Pending Title`: status exactly `Pending`.
  - `QA T104 Planned`: status `Planned`.
  - `QA T104 Awarded`: status `Awarded`.
- 3 donations: amounts `$25.50`, `$50.25`, `$100.25`.
- Volunteer attendance: 3 records of `2.5`, `3.25`, and `1.25` hours.
- Orientation reminder: one active volunteer with `dateSubmitted` exactly 8 days in the past and either no `orientationInvitation` or an invitation with `firstEmailSentAt=null`; name `QA T104 Reminder`.
- Confirmed invitation: one selected-slot invitation for `QA T104 Confirmed`, status `CONFIRMED`, `confirmedAdminUserId` set to the signed-in admin, a start/end time and meeting link. Confirmed tasks return the most recent 10 for this admin only.

## Source aggregation rules

- Active volunteers: count `Volunteer.isDeleted=false` → `5`.
- Donors: count all `Donor` records → `4`.
- Grants: count all `Grant` records → `4`.
- Attendance: sum all `VolunteerAttendance.hoursWorked` → `7` hours.
- Average donation: average all `Donation.amount` values → `58.666...`; UI uses `toFixed(0)` → `$59`.
- Pending grants: count `Grant.status` exactly equal to lowercase `pending` → `1`.
- The visible grant form's `Pending` value may not satisfy this API filter. Do not invent case-insensitive intended behavior; record this as a source discrepancy requiring product confirmation.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin` and reload with the controlled dataset. | Active volunteers `5`, donors `4`, grants `4`, attendance `7 hrs`, average donation `$59`, pending grants `1`. |
| 2 | Load reminder baseline without the reminder fixture. | No orientation scheduling reminder appears. |
| 3 | Add the 8-day-old reminder fixture and reload. | Exactly one reminder names `QA T104 Reminder`; text indicates over-a-week eligibility; **Go Schedule Orientation** links to `/admin/volunteer`. A 7-day-old volunteer must not be assumed eligible unless the runtime crosses the source threshold. |
| 4 | Add the confirmed invitation fixture and reload. | Confirmed task card shows the volunteer, selected-slot start/end or confirmed status, and meeting link for the signed-in admin. |
| 5 | Block the `/api/admin/dashboard/box7/donation` request and reload. | The dashboard Promise fails as a whole: key-metric values that successfully loaded may remain visible, the average may remain `-`, and top-card fallback behavior must not be recorded as verified successful data. Network/HTTP failure is never evidence of an average `$0`. |
| 6 | Unblock the request and reload. | Dashboard resumes and average donation returns `$59`; no stale error blocks normal loading. |
| 7 | Block `/api/admin/dashboard/box1`, `/box2`, `/box3`, `/box7/hours`, `/box7/grants`, and `/box6` one at a time if the approved environment permits, reload, then unblock and reload. | Each failure is distinguishable from a legitimate zero/empty result. Admin UI may display `-` or fallback `0` inconsistently; record exact rendering without treating a failed request as successful data. |
| 8 | Observe general Tasks. | No task add/toggle/delete is expected to persist; `box6` returns `[]` and mutations are incomplete/disabled. |

## Cleanup

- Use only approved isolated-dataset reset/cleanup for grants, donors, donations, volunteers, attendance, and orientation fixtures.
- Restore request blocking and remove sandbox mail evidence.

## Known limitations

- Execution is blocked until the isolated fixture and cleanup mechanism exist.
- Pending status casing is source-indicated and requires product confirmation.
- General Tasks are stubbed.