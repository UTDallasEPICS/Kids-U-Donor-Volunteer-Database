# T034 — CSV export page cards

| Field | Value |
| --- | --- |
| Test ID | T034 |
| Feature ID | F18 |
| Name | Export page provides all three CSV downloads |

## Preconditions

- Stage is deployed; signed-in SUPER_ADMIN or authorized ADMIN.
- Required role: `SUPER_ADMIN`; ADMIN direct-route access is tested as current behavior only.

## Test data

- Route `/admin/export`.
- Available export cards: Volunteers, Donors, and Events.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | As SUPER_ADMIN, open **Export** from the super-admin sidebar. | `/admin/export` loads and all three cards—Volunteers, Donors, and Events—are visible. |
| 2 | Inspect each card's download control. | Volunteers, Donors, and Events each provide a distinct enabled download button. Donor/grant API-only routes are not represented as cards. |
| 3 | As ADMIN, open `/admin/export` directly if approved. | Current middleware permits direct access; record this as current behavior requiring product confirmation. The sidebar omission does not change actual direct-route access. |

## Cleanup

- No records are changed. Close downloads or remove downloaded local copies.

## Scope

- Navigation/cards/download entry points only. T120 verifies filenames, headers, parsed rows, and sensitive-field exclusions. T100/T101 cover unauthenticated and role authorization.

## Known limitations

- Page smoke checks must not be used as file-content evidence.