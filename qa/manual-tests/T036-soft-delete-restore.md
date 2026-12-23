# T36 — Soft-delete and restore user

| Field | Value |
| --- | --- |
| Test ID | T36 |
| Feature ID | F19, F1 |
| Name | Deactivate and restore account |

## Preconditions

- Super admin. Dedicated disposable account.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | `/super-admin/promote` → soft-delete test user; confirm. | User marked deleted in list. |
| 2 | Attempt login as deleted user on `/`. | Error: deactivated / contact super admin (403). |
| 3 | Super admin restores user. | User can log in again. |