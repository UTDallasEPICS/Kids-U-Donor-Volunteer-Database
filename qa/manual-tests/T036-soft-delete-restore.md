# T036 — Soft-delete and restore user

| Field | Value |
| --- | --- |
| Test ID | T036 |
| Feature ID | F19, F1 |
| Name | Deactivate and restore account |

## Preconditions

- Stage is deployed; signed-in SUPER_ADMIN. Use a dedicated verified disposable account, never a shared QA persona.
- Required role: `SUPER_ADMIN` for management; target account for login check.

## Test data

- Disposable target `qa-t36-<RUN_ID>@example.invalid`, verified, 2FA disabled, original role `ADMIN` or `VOLUNTEER`; password remains in team vault.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/super-admin/promote`, request soft-delete for the target, then cancel the confirmation. Reload the list. | Target remains active and can still sign in. |
| 2 | Request deletion again, confirm, and reload Promotion. | Target appears deleted/marked inactive. |
| 3 | Attempt login as the deleted user on `/`. | Deactivated-account error appears; no authenticated session is issued. |
| 4 | Restore the target from Promotion, reload the list, and verify its original role. | Target is active and retains its original role after reload. |
| 5 | Fresh login as the target. | Login succeeds and routes to the original role home. |

## Cleanup

- Ensure the target is restored at its original role and can log in; log out all sessions.

## Scope

- Fresh login/deactivation and confirmation-cancel smoke path. T126 covers active-session behavior and role-change rejection for deleted users.