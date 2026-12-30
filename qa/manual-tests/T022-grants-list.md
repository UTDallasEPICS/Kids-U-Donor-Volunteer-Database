# T022 — Grants list

| Field | Value |
| --- | --- |
| Test ID | T022 |
| Feature ID | F11 |
| Name | Grants table columns |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.

## Test data

- No setup required; an empty grant list is acceptable for this smoke case.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | In the admin sidebar, open **Grants** → **Grants List** and inspect `/api/admin/grants/get` in Network tools. | GET responds 2xx and table headers render. A successful response with zero rows is a legitimate empty result; non-2xx/network/load error is a failure even if the page shows an empty table. |
| 2 | Check headers. If a grant row exists, inspect its first cell. | Headers are Grantor, Status, Purpose, Start Date, End Date, Amount Awarded. Source indicates the first-cell value is grant name, not grantor; the intended grantor value is covered by T114. |
| 3 | If a row exists, open it. | The grant detail route opens. T114 covers CRUD and association behavior. |

## Known limitations

- No search/filter/sort/pagination controls are exposed. A zero-row success currently renders a blank table rather than dedicated empty-state copy. The Grantor column currently renders grant name; this is a source-indicated defect, not acceptable behavior. T114 checks intended grantor relationship and persistence.