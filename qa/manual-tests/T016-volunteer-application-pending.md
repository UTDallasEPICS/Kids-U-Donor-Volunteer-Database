# T16 — Application pending state

| Field | Value |
| --- | --- |
| Test ID | T16 |
| Feature ID | F6 |
| Name | Volunteer sees pending application |

## Preconditions

- Volunteer has submitted an application (T15).
- Volunteer with `PENDING` application (after T15).

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/volunteers/apply`. | Status shows pending; user is not treated as fully approved volunteer for admin roster until accepted. |