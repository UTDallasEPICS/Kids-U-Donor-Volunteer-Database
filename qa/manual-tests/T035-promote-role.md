# T35 — Promote user role

| Field | Value |
| --- | --- |
| Test ID | T35 |
| Feature ID | F19 |
| Name | Super admin changes role |

## Preconditions

- Super admin logged in. Disposable test volunteer account.

## Test data

- Test volunteer email (not production users)

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | **Promotion** → `/super-admin/promote`. | Searchable user list. |
| 2 | Find test volunteer. Change role to **ADMIN**; confirm modal. | Success message; user list shows `ADMIN`. |
| 3 | Log in as that user. | Home is `/admin`, not `/volunteers`. Revert role to `VOLUNTEER` after test. |