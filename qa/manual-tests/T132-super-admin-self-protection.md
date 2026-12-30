# T132 — Super-admin self-protection

| Field | Value |
| --- | --- |
| Test ID | T132 |
| Feature ID | F19 |
| Name | Super-admin cannot demote or delete self |

## Preconditions

- Execution is blocked unless a disposable secondary SUPER_ADMIN and an independent authorized recovery administrator are available.
- Never execute against the team's only working super-admin or a production account.
- Run with the disposable account in a secure authorized API client/session.

## Test data

- Disposable acting super-admin `qa-t132-self-<RUN_ID>@example.invalid`; account ID and role `SUPER_ADMIN` recorded only in approved QA notes.
- Independent recovery administrator is an existing or disposable approved SUPER_ADMIN account that can restore role/deletion if the protection fails.
- Role API: `POST /api/super-admin/promote`, JSON `{"userID":"<ACTING_USER_ID>","targetRole":"ADMIN"}` or `targetRole":"VOLUNTEER"`.
- Delete API: `DELETE /api/super-admin/promote`, JSON `{"userID":"<ACTING_USER_ID>"}`.
- Never include passwords, cookies, bearer tokens, or credentials in evidence.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open Promotion as the disposable acting super-admin and reload. | The acting account is excluded from manageable users. |
| 2 | Send `POST` with targetRole `ADMIN`, then repeat with `VOLUNTEER`. | Each request returns HTTP 400 and `You cannot demote your own super admin account`; role remains SUPER_ADMIN after reload and fresh `/api/auth/me`. |
| 3 | Send `DELETE` with the acting account's own userID. | HTTP 400 `You cannot delete your own account`; `deletedAt` remains null and the account remains active. |
| 4 | Reload Promotion and current account session/API. | No role/deletion mutation occurred; independent recovery administrator can still authenticate. |

## Cleanup / recovery

- No cleanup should be needed if protection passes.
- If self-demotion unexpectedly succeeds, recovery administrator immediately promotes the disposable account to SUPER_ADMIN with `POST` targetRole `SUPER_ADMIN`, reloads, and verifies login.
- If self-deletion unexpectedly succeeds, recovery administrator sends `PATCH /api/super-admin/promote` with `{"userID":"<ACTING_USER_ID>"}` and verifies active state and original SUPER_ADMIN role.
- Preserve account ID and redacted evidence; remove the disposable account only after recovery is confirmed.

## Known limitations

- UI exclusion is not sufficient; API source enforces both self-demotion and self-deletion.
- Execution is blocked if independent recovery or disposable super-admin access cannot be guaranteed.