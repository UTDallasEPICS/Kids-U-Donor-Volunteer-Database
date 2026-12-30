# T127 — Super-admin dashboard reporting

| Field | Value |
| --- | --- |
| Test ID | T127 |
| Feature ID | F19 |
| Name | Super-admin dashboard displays supported data accurately |

## Preconditions

- Stage is deployed; signed-in SUPER_ADMIN.
- Execution is blocked until the T104 approved isolated dataset and cleanup mechanism exist.
- Reuse the T104 fictional fixture; do not modify shared stage records.

## Test data

- T104 baseline: 5 active volunteers, 2 deleted volunteers, 4 donors, 4 grants, 3 donations of `$25.50`, `$50.25`, `$100.25`, attendance of `2.5`, `3.25`, `1.25` hours, and pending counts split as one lowercase `pending`, one `Pending`, and two other statuses.

## Source-backed expected values

- Active volunteers: `5`.
- Total donors: `4`.
- Volunteer hours: `7 hrs`.
- Average donation: `$59` after UI `toFixed(0)` from `58.666...` source average.
- Pending grants: `1` because the API compares status exactly to lowercase `pending`.
- Total Grants: UI state `totalGrants` is never assigned by the fetch sequence, so it renders fallback `0`; this is not verified live grant reporting.
- Campaign Performance: SVG and labels are hard-coded and do not fetch campaign records; do not report them as live campaign performance.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/super-admin` with the T104 controlled dataset and reload. | Active volunteers `5`, donors `4`, hours `7`, average `$59`, and pending grants `1` are consistent with source APIs. |
| 2 | Inspect Total Grants. | It remains fallback `0` because source never fetches `/api/admin/dashboard/box3` or assigns `totalGrants`; this is a known data defect, not a legitimate grant count. |
| 3 | Inspect Campaign Performance. | The graphic remains hard-coded. It is not supported campaign reporting and must not be described as data-backed. |
| 4 | Block a supported metric request and reload. | A failed request or HTTP error is not a legitimate zero or empty result. Record the rendered fallback separately and do not claim metric accuracy. |
| 5 | Restore the request and reload. | Supported metrics recover to `5`, `4`, `7 hrs`, `$59`, and `1` pending. |

## Cleanup

- Use T104 cleanup/reset and restore request blocking.

## Known limitations

- Total Grants is unpopulated because source fetches no grant-count endpoint.
- Campaign Performance is a hard-coded graphic.
- Pending status casing is unconfirmed business behavior.