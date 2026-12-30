# T108 — Edit donation and verify persistence

| Field | Value |
| --- | --- |
| Test ID | T108 |
| Feature ID | F9 |
| Name | Edit donation details |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- A disposable donation exists and its original values are recorded.

## Test data

- Change amount to `51.37` and campaign to `QA Edited Campaign`; retain the donor and record ID.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open donation detail, change the amount and campaign, wait until **Save** is enabled, then select it. | Save reports success; edited fields match submitted values. |
| 2 | Reload detail and return to the donations list. | Updated values persist and the donation still links to the same donor. |
| 3 | On an unchanged donation detail page, inspect Save without clicking it. | Save is disabled while the form is unchanged; no update is submitted. |

## Cleanup

- Restore the original values or delete the disposable donation.

## Known limitations

- Detail update failure behavior should be recorded if reproduced; do not mark persistence based only on the alert.