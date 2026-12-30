# T039 — Deactivated account login

| Field      | Value                                |
| ---------- | ------------------------------------ |
| Test ID    | T039                                 |
| Feature ID | F1, F19                              |
| Name       | Deactivated user cannot authenticate |

## Preconditions

- Stage is deployed; disposable verified account is soft-deleted by SUPER_ADMIN or is pre-seeded deactivated.
- Required role: signed-out target account; a SUPER_ADMIN is required to prepare/restore it.

## Test data

- Dedicated disposable account only; never deactivate a shared QA persona.

## Steps

| Step | Action                                            | Expected result                                                                          |
| ---- | ------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 1    | Login with the deactivated account's credentials. | HTTP 403-style response, no JWT authentication cookie, and no redirect to a module home. |

## Cleanup

- Restore the account through SUPER_ADMIN management and verify a fresh login succeeds.
