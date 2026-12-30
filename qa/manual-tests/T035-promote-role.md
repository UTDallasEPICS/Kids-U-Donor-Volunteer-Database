# T035 — Promote user role

| Field | Value |
| --- | --- |
| Test ID | T035 |
| Feature ID | F19 |
| Name | Super admin changes role |

## Preconditions

- Stage is deployed; signed-in SUPER_ADMIN. Use a disposable, verified volunteer account; controlled verification inbox must be available if provisioned through T8.
- Required role: `SUPER_ADMIN`.

## Test data

- Target email `qa-role-<RUN_ID>@example.invalid`; password remains in team vault.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open **Promotion** at `/super-admin/promote`. | Searchable user list loads and excludes the acting super-admin. |
| 2 | Find the disposable target, change role to `ADMIN`, confirm the modal, and reload Promotion. | Success message appears and reloaded list shows `ADMIN`. |
| 3 | Log in as that target. | Home is `/admin`, not `/volunteers`. Return to Promotion, demote the target to `VOLUNTEER`, confirm, and reload. |
| 4 | Log in fresh as the target again. | Fresh login routes to `/volunteers`; restored role remains after reload. |

## Cleanup

- Restore the test user to `VOLUNTEER`, reload Promotion to verify, and log out the target account.

## Scope

- Successful role-change smoke path. Search/filter, confirmation cancellation, permission enforcement, stale sessions, and self-protection are covered by T124, T125, and T132.