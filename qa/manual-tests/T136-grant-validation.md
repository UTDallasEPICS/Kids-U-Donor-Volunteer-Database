# T136 — Grant required-field and range validation

| Field      | Value                                               |
| ---------- | --------------------------------------------------- |
| Test ID    | T136                                                |
| Feature ID | F11                                                 |
| Name       | Grant form blocks missing fields and invalid ranges |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Provision a dedicated active grantor through **Add a Grant** → **Add New Grantor** using the setup values below. Record its ID and current grant count. Do not submit a valid grant.

## Test data

- Grantor: enter name `Taylor QA T136 <RUN_ID>`; the organization name is the full string and the representative is first name `Taylor`, last name `QA T136 <RUN_ID>`. Title `Program Officer`; email `qa-t136-<RUN_ID>@example.invalid`; website `https://example.invalid/qa-t136-<RUN_ID>`.
- Valid baseline grant: grantor above; name `QA T136 Grant <RUN_ID>`; status Pending; requested amount `1200`; awarded amount `500`; purpose General; start `2027-02-01`; end `2027-03-01`; quarter 1; funding area/use area General; proposal due `2027-01-15`; application type New; internal owner `QA Owner`; restriction `QA restriction`; matching requirement `QA matching`; summary `QA T136 proposal`; multi-year/acknowledgement/renewal false.

## Steps

| Step | Action                                                                                                                                                                                                                                                                                                                    | Expected result                                                                                                                                                     |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | On a fresh Add a Grant form, fill all baseline fields except Grant Name and select **Submit Grant**.                                                                                                                                                                                                                      | Snackbar identifies `name` as missing; grant count remains unchanged and `QA T136 Grant <RUN_ID>` is absent from Grants List.                                       |
| 2    | For each field below, restore baseline values, clear only the named field, select **Submit Grant**, observe the snackbar, then restore it before the next iteration: Grantor selection (`grantorId`), Grant Name, Requested Amount (blank/0), Purpose, Start Date, End Date, Proposal Due Date, Internal Owner, Use Area. | Each attempt reports the missing field in `Missing required fields`; no grant is created and grant count remains unchanged.                                         |
| 3    | With all baseline fields valid, set Requested Amount to `0` and submit. Then repeat with `-1`.                                                                                                                                                                                                                            | Zero is reported as missing in `Missing required fields` because it is falsy; `-1` reaches the positive-number validation message. Neither attempt creates a grant. |
| 4    | Restore requested amount `1200`, set Start Date `2027-02-01` and End Date `2027-01-31`, then submit.                                                                                                                                                                                                                      | Date-range error states End Date must be after Start Date; no grant is created.                                                                                     |
| 5    | Restore the baseline and navigate away without submitting.                                                                                                                                                                                                                                                                | Grant count remains at its starting value and no grant with the test name exists.                                                                                   |

## Cleanup

- No grant should be created. Soft-delete the setup grantor only if created solely for this case and approved cleanup/reset can clean its organization/person rows; otherwise keep it in the isolated QA dataset and block execution where cleanup cannot be guaranteed.

## Known limitations

- The form validates the listed fields client-side. The API only checks presence of a subset and does not enforce the same positive-amount/date-range rules. Status, Quarter, Funding Area, and Application Type initialize with non-empty defaults and have no blank menu option, so this UI case does not claim to test them blank. Confirm required-field and minimum grant policy with Caleb/KidsU; no successful grant is submitted here.
