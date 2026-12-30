# T101 — Role access matrix

| Field | Value |
| --- | --- |
| Test ID | T101 |
| Feature ID | F1, F18, F19 |
| Name | Representative role access matrix |

## Preconditions

- Stage is deployed. Valid, verified QA volunteer, admin, and super-admin accounts exist; 2FA is off for these accounts.
- Required roles: `VOLUNTEER`, `ADMIN`, and `SUPER_ADMIN`, tested in separate browser sessions.

## Test data

- `qa/test-data/auth/volunteer.json`, `admin.json`, and `super-admin.json`; passwords come from the team vault.
- Representative pages: `/volunteers`, `/admin/donations`, `/super-admin/promote`, `/admin/export`.
- Representative read-only APIs: `/api/auth/me`, `/api/admin/donations`, `/api/super-admin/promote`, plus `/api/admin/volunteer/export`, `/api/admin/donors/export`, and `/api/admin/events/export`.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | As VOLUNTEER, open `/admin/donations` and `/super-admin/promote`. | Both pages redirect to `/volunteers`; protected content is not shown. |
| 2 | As VOLUNTEER, request `/api/admin/donations` and `/api/super-admin/promote`. | Middleware returns HTTP 403 for the role mismatch and no protected records are returned. `/api/auth/me` may return the volunteer identity. |
| 3 | As ADMIN, open `/super-admin/promote` and `/api/super-admin/promote`. | Page redirects to `/admin`; API returns HTTP 403 and no promotion data. |
| 4 | As ADMIN, open `/admin/donations` and `/api/admin/donations` directly. | Admin pages and read-only API are accessible according to current middleware permissions. |
| 5 | As ADMIN, open `/admin/export` directly and record the response. | Current middleware allows direct `/admin` route access, so the Export page may be accessible even though the admin sidebar omits it. This is current behavior; intended ADMIN Export permission requires confirmation. It must not be inferred from a sidebar link alone. |
| 6 | As VOLUNTEER, call `GET /api/admin/volunteer/export`, `/api/admin/donors/export`, and `/api/admin/events/export`. | Each API returns HTTP 403 `Forbidden`; no CSV data or attachment is returned. |
| 7 | As ADMIN and SUPER_ADMIN, call all three export APIs directly. | Both roles receive HTTP 200 text/csv attachments under current `/api/admin` middleware; filename and content assertions remain T120. |
| 8 | As SUPER_ADMIN, open `/super-admin/promote`, `/admin/donations`, and representative `/api/super-admin/promote` plus `/api/admin/donations`. | Super-admin accesses both current super-admin and admin areas/APIs. Middleware does not infer permissions from hidden or visible navigation links. |

## Cleanup

- Log out each account.

## Known limitations

- T125 separately covers role changes and resulting sessions. This case is a representative authorization matrix, not a complete route crawl. Hidden sidebar links are not authorization evidence. DIRECT ADMIN Export access is source-supported but permission intent remains to confirm.