# T3 — Volunteer opens event registration

| Field | Value |
| --- | --- |
| Test ID | T3 |
| Feature ID | F3, F4 |
| Name | Volunteer opens Register For Event |

## Preconditions

- Volunteer account from T1 exists, verified, 2FA off.
- Stage may have zero or more events. Empty list is acceptable.
- Browser is at `/volunteers/registration` and volunteer is logged in.

## Test data

- `qa/test-data/auth/volunteer.json` (+ password from team vault)

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Sign in as the volunteer. | Lands on `/volunteers`. |
| 2 | Click sidebar **Register For Event**. | URL is `/volunteers/registration`. Heading **Register for Events** is visible. |
| 3 | Read the event list. | **Available Events** is visible. If events exist, each row shows the event name. A registered event shows a **Registered** badge. |
