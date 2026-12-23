# T17 — Confirm orientation slot

| Field | Value |
| --- | --- |
| Test ID | T17 |
| Feature ID | F3, F7 |
| Name | Volunteer picks orientation time when invited |

## Preconditions

- Admin/super admin sent orientation invite for this volunteer (dashboard orientation workflow).
- Invitation has open slots, not expired.

## Test data

- QA volunteer with active invitation

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Log in → `/volunteers`. | Upcoming Events includes orientation; banner to choose slot if not confirmed. |
| 2 | Open slot picker modal. Select slot. Confirm. | Success text; orientation shows **confirmed** or selected time. |
| 3 | API sanity (optional): `/api/volunteer/orientation/options` shows `CONFIRMED`. | Matches UI. |