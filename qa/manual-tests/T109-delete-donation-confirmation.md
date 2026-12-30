# T109 — Donation delete confirmation

| Field | Value |
| --- | --- |
| Test ID | T109 |
| Feature ID | F9 |
| Name | Cancel and confirm donation deletion |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Create or select a dedicated disposable donation and record its ID.

## Test data

- Donation label/amount: unique `QA delete donation` record.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open the donation detail, wait until **Delete** is enabled, choose it, and cancel the confirmation. | Detail remains open and the donation remains in the list after refresh. |
| 2 | Choose Delete again and confirm. | Success feedback appears and user returns to the donations list. |
| 3 | Refresh the list and request the old detail URL. | Deleted record is absent; old detail does not expose it. |

## Cleanup

- None after confirmed deletion. If delete fails, retain the record ID for reporting and remove it only after capturing evidence.

## Known limitations

- Deletion is destructive and appears hard-delete; never use a non-disposable record.