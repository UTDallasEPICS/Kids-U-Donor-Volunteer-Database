# T100 — Unauthenticated protected routes

| Field | Value |
| --- | --- |
| Test ID | T100 |
| Feature ID | F1 |
| Name | Protected pages and APIs reject unauthenticated access |

## Preconditions

- Stage is deployed. Use a private browser window with no active session and no authentication cookie.
- Required role: unauthenticated.

## Representative route matrix

| Type | Representative route | Expected unauthenticated result | Protected data |
| --- | --- | --- | --- |
| Volunteer page | `/volunteers` | Redirect to `/` with `redirect=/volunteers` | Volunteer dashboard/content absent |
| Admin page | `/admin/donations` | Redirect to `/` with `redirect=/admin/donations` | Donation page/data absent |
| Super-admin page | `/super-admin/promote` | Redirect to `/` with `redirect=/super-admin/promote` | Promotion/user data absent |
| Shared read-only API | `/api/auth/me` | HTTP 401 JSON unauthorized/not-authenticated response | No identity data returned |
| Admin read-only API | `/api/admin/donations` | HTTP 401 JSON unauthorized response | No donation records returned |
| Super-admin read-only API | `/api/super-admin/promote` | HTTP 401 JSON unauthorized response | No account or role data returned |
| Volunteer export API | `GET /api/admin/volunteer/export` | HTTP 401 JSON unauthorized response | No volunteer CSV rows returned |
| Donor export API | `GET /api/admin/donors/export` | HTTP 401 JSON unauthorized response | No donor CSV rows returned |
| Event export API | `GET /api/admin/events/export` | HTTP 401 JSON unauthorized response | No event CSV rows returned |

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open each representative page in the matrix directly. | Middleware redirects to `/` with the route preserved in the `redirect` parameter; no page data renders. |
| 2 | Request each representative protected API directly in Network tools or an authorized local HTTP client. | HTTP 401 `Unauthorized`; no records or identity fields are returned. |
| 3 | Change the URL/query or refresh after a redirect. | Protected content is still absent and no cookie/session is created. |

## Cleanup

- Close the private window; no data changes.

## Known limitations

- This is a manual representative matrix, not an exhaustive route crawl. Middleware source defines the actual page/API boundaries and expected unauthenticated HTTP status is 401 for APIs.