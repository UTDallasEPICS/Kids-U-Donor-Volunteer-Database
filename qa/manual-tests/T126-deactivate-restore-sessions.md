# T126 — Deactivate and restore user sessions

| Field | Value |
| --- | --- |
| Test ID | T126 |
| Feature ID | F1, F19 |
| Name | Deactivated user is blocked and can be restored |

## Preconditions

- Stage is deployed; signed-in SUPER_ADMIN and disposable verified ADMIN target with an active session in a second browser.
- Required role: SUPER_ADMIN for management; ADMIN target for active-session access checks.

## Test data

- Dedicated disposable user `qa-t126-<RUN_ID>@example.invalid`, original role `ADMIN`, password in team vault.
- Role API `POST /api/super-admin/promote` with JSON `{"userID":"<TARGET_ID>","targetRole":"VOLUNTEER"}`.
- Protected page/API `/admin/donations` and `/api/admin/donations`.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | With the target signed in in the second browser, soft-delete and confirm from Promotion, then reload Promotion. | Target appears deleted (`isDeleted=true`). |
| 2 | In the target's existing session, request `/admin/donations` and `/api/admin/donations`. | Intended behavior is immediate denial; source middleware may still accept an existing valid ADMIN JWT, so record the actual result as stale-session behavior, not passing security. |
| 3 | As SUPER_ADMIN, attempt the role POST above against the deleted target. | HTTP 400 `User account is deleted. Restore the account first.`; target role and deleted state remain unchanged. |
| 4 | Inspect Promotion controls for the deleted row. | Record any role-change control shown despite the deleted state. It is misleading if it appears actionable, because the API rejects role changes until restoration. |
| 5 | Fresh-login as the deleted target in a separate private session. | HTTP 403 deactivated response; no new session/cookie or role-home redirect. |
| 6 | Restore the target using the approved Promotion action. Reload Promotion and verify active state plus original `ADMIN` role. | Account is active and role remains ADMIN after reload. |
| 7 | Fresh-login as the restored target. | Login succeeds and routes to `/admin`; existing/fresh access matches the original role. |

## Cleanup

- Leave the target restored and at original `ADMIN` role; log out both sessions.

## Known limitations

- Existing-token revocation is incomplete: middleware checks JWT and deletedAt in `/api/auth/me`, but page middleware may accept a valid JWT until expiry. No actual session token belongs in evidence.