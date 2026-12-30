# T018 — Admin dashboard widgets

| Field | Value |
| --- | --- |
| Test ID | T018 |
| Feature ID | F8 |
| Name | Admin dashboard loads metrics and orientation sections |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.

## Test data

- Use stage data only as a smoke baseline; use T104 controlled records for metric accuracy.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin`. | Dashboard and metric labels render; values are not asserted in this smoke case. |
| 2 | Locate orientation reminders and confirmed orientation tasks. | Reminder section links to volunteer scheduling; confirmed tasks display invite/meeting details when present. |
| 3 | Navigate to another admin page and return to `/admin`; reload once. | Dashboard reloads without a stuck loading state and independent widget cards render. |

## Cleanup

- Log out. No data changes.

## Known limitations

- General task mutations are disabled in the current source. T104 covers metric accuracy and state behavior.