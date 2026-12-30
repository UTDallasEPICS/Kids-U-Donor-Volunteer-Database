# T107 — Anonymous and in-kind donation

| Field | Value |
| --- | --- |
| Test ID | T107 |
| Feature ID | F9 |
| Name | Create anonymous cash and in-kind donations |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Record donor and donation list baselines. Use two unique disposable donations; no real donor data.

## Test data

- Cash: One-Time; amount/tax amount `19.23`; method Cash; date `2027-02-10`; campaign `QA T107 Cash <RUN_ID>`; fund `QA T107 Cash Fund`; recurrence None; source Website; Matching/Acknowledgement false.
- In-Kind: amount/tax amount `28.50`; item `QA T107 supplies <RUN_ID>`; date `2027-02-11`; campaign `QA T107 InKind <RUN_ID>`; fund `QA T107 InKind Fund`; recurrence None; source Event; Matching/Acknowledgement false. Payment Method is not shown for In-Kind.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Record donor count. Open **Add a Donation**, choose Anonymous, enter the Cash data, and select **Add** once. | Success alert appears; exactly one donation is created with no donor relation. |
| 2 | Create the In-Kind donation using the listed item/value data. | Success alert appears; one donation is created with type In-Kind and the item/value; no payment method control is shown. |
| 3 | Refresh Donations List; open each row identified by its unique campaign, then check Donors List for the run-specific identifiers. | Each donation persists once with `Anonymous Donor`/no donor identity and its expected amount, date, campaign, fund, and type. Donor count is unchanged and no donor records were created for either donation. |

## Cleanup

- Delete both donations by their unique campaigns; refresh and confirm neither remains. Donor count remains at its recorded baseline.

## Known limitations

- Required-field behavior is covered in T130. Campaign and Fund are free text. The anonymous endpoint does not send thank-you email.
