# T125 — Role changes and permission enforcement

| Field | Value |
| --- | --- |
| Test ID | T125 |
| Feature ID | F1, F19 |
| Name | Role changes enforce super-admin permissions |

## Preconditions

- Stage is deployed. Disposable target starts as `ADMIN`; a SUPER_ADMIN controller and separate unauthorized ADMIN/VOLUNTEER sessions are available.
- The unauthorized target and disposable role target must be verified and not shared.

## Test data

- Role target `QA T125 Target <RUN_ID>`, `qa-t125-<RUN_ID>@example.invalid`, initial role `ADMIN`.
- Protected page `/admin/donations`.
- Protected page `/super-admin/promote`.
- Role API `POST /api/super-admin/promote` with JSON `{"userID":"<TARGET_ID>","targetRole":"VOLUNTEER"}`.
- Protected read-only API `/api/admin/donations`.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | As an unauthorized disposable ADMIN, open `/super-admin/promote` and send the exact POST role mutation above. | Page redirects to `/admin`; API returns HTTP 403 `Forbidden`; target role remains ADMIN after reload. |
| 2 | As an unauthorized disposable VOLUNTEER, open `/super-admin/promote` and send the exact POST role mutation to `ADMIN` or `VOLUNTEER`. | Page redirects to `/volunteers`; API returns HTTP 403 `Forbidden`; target role remains unchanged. |
| 3 | As SUPER_ADMIN, demote the disposable target from ADMIN to VOLUNTEER using the UI POST contract, confirm, and reload Promotion. | Target role is VOLUNTEER and the UI/API reload consistently shows no ADMIN role. |
| 4 | In the target's already-active pre-demotion browser session, request `/admin/donations` and `/api/admin/donations`. | Intended immediate enforcement: page denied and API 403/redirect behavior according to the middleware. Source currently verifies JWT role claims, so stale ADMIN claims may continue page/API access until re-login; record this source-indicated defect separately. |
| 5 | Attempt `/super-admin/promote` in the existing target session. | It must not expose super-admin data. A stale existing JWT may temporarily preserve page/API authorization until expiry; that is not acceptable intended behavior. |
| 6 | Sign out the target and fresh-login. | Fresh JWT role is VOLUNTEER; `/admin/donations` redirects to `/volunteers` and `/api/admin/donations` returns HTTP 403. |
| 7 | Reload Promotion as SUPER_ADMIN. | Target remains VOLUNTEER after the stale/fresh session checks. |

## Cleanup

- Restore target to its approved original role, log out all sessions, and remove the disposable account if no longer needed.

## Known limitations

- Middleware authorizes by JWT payload claims and does not reload the database role on each request. Stale JWT authorization after demotion is a source-indicated security defect. T124 owns search/filter UX; T126 owns deactivation. No credentials or tokens belong in evidence.