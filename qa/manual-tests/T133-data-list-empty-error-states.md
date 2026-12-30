# T133 — Assigned data-list empty and error states

| Field | Value |
| --- | --- |
| Test ID | T133 |
| Feature ID | F9, F10, F11, F12 |
| Name | Donation, donor, grant, and grantor lists handle empty/load errors |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Prefer an approved isolated empty QA dataset. Never delete shared stage records to create emptiness.
- Empty-state execution is blocked if no isolated empty dataset is available.
- Browser request blocking is allowed only for failure/recovery checks and must be removed after each step.

## Test data

| Assigned list | Page | Read-only API |
| --- | --- | --- |
| Donations | `/admin/donations` | `GET /api/admin/donations` |
| Donors | `/admin/donors` | `GET /api/admin/donors` |
| Grants | `/admin/grants` | `GET /api/admin/grants/get` |
| Grantors | `/admin/grants/grantor` | `GET /api/admin/grantors/get` |

## Steps

Repeat the following sequence explicitly for each row:

### Donations

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin/donations` with the approved isolated empty dataset. | HTTP 200 successful empty response settles from loading, no stale rows remain, and the UI does not display a failed request as success. A dedicated empty copy is preferred but absence is not a network failure. |
| 2 | Block `GET /api/admin/donations`, reload. | Loading ends and visible HTTP/network failure is distinguished from an empty 200. A failed request must not show as verified empty data. |
| 3 | Restore the request and reload. | Normal donation list/loading resumes. |

### Donors

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin/donors` with the approved isolated empty dataset. | HTTP 200 successful empty response settles and no stale donor rows remain. |
| 2 | Block `GET /api/admin/donors`, reload. | Visible error/loading recovery is distinct from successful empty data. |
| 3 | Restore the request and reload. | Normal donor list/loading resumes. |

### Grants

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin/grants` with the approved isolated empty dataset. | HTTP 200 successful empty response settles with no stale grant rows. |
| 2 | Block `GET /api/admin/grants/get`, reload. | Failed or non-2xx response is distinguishable from an empty 200; record any grant-page failure that is hidden or misclassified by the source. |
| 3 | Restore the request and reload. | Normal grants list/loading resumes. |

### Grantors

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin/grants/grantor` with the approved isolated empty dataset. | HTTP 200 successful empty response settles with no stale grantor rows. |
| 2 | Block `GET /api/admin/grantors/get`, reload. | Visible loading/error behavior is distinct from successful empty data. |
| 3 | Restore the request and reload. | Normal grantor list/loading resumes. |

## Cleanup

- Restore every browser request blocker.
- No shared records are deleted or modified.
- If isolated empty data is unavailable, mark all empty-state steps blocked; failure/recovery may still be exercised only against approved test-only request blocking.

## Known limitations

- Empty dataset checks are blocked without approved isolation.
- Donation/donor/grant/grantor UI controls do not expose unsupported search/filter/sort/pagination controls.
- Record exact UI copy and HTTP behavior; do not treat absence of dedicated empty copy as a network failure.