# T124 — Promotion search, filter, and confirmation

| Field | Value |
| --- | --- |
| Test ID | T124 |
| Feature ID | F19 |
| Name | Search and filter users before confirmed actions |

## Preconditions

- Stage is deployed; signed-in SUPER_ADMIN.
- Disposable accounts below must exist and be verified; do not select the acting super-admin or real accounts.

## Test data

- Acting super-admin: team-vault account; excluded by the API and must not appear.
- `QA T124 Asha Alpha`, `qa-t124-alpha@example.invalid`, role `VOLUNTEER`.
- `QA T124 Bruno Beta`, `qa-t124-beta@example.invalid`, role `ADMIN`.
- `QA T124 Carmen Gamma`, `qa-t124-gamma@example.invalid`, role `SUPER_ADMIN`.
- `QA T124 Dara Delta`, `qa-t124-delta@example.invalid`, role `VOLUNTEER`.
- Search terms: `Asha`, `qa-t124-beta`, `volunteer`, `super admin`, `No Match T124 ZZZ`.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/super-admin/promote`. | Acting super-admin is absent. The four disposable accounts appear when All roles and an empty search are selected. |
| 2 | Search `Asha`, `qa-t124-beta`, `volunteer`, and `super admin` separately with All roles. | `Asha` matches only Alpha; email matches only Beta; `volunteer` matches only the volunteer-role rows (UI also searches role text); `super admin` matches Gamma only. Names/emails are case-insensitive in source. |
| 3 | Search `No Match T124 ZZZ`. | No eligible user rows appear; clear search restores the eligible list. |
| 4 | Select each role filter: All, Volunteer, Admin, Super Admin. | Each filter shows only the matching role; All restores all eligible roles. |
| 5 | Combine search `Asha` with filter Volunteer. | Only Alpha appears. Change filter to Admin while retaining the search. | No row is shown because Alpha is not ADMIN. Clear search and retain filter to verify the exact role set. |
| 6 | Request a role change from Volunteer to ADMIN for Dara; cancel confirmation. | Dara remains VOLUNTEER in list and after reload. |
| 7 | Request the same change again and confirm. | Success feedback appears; Dara becomes ADMIN and reload preserves the role change. |

## Cleanup

- Restore Alpha/Bruno/Carmen/Dara to original roles and verify each in `/super-admin/promote`; log out all test sessions.
- Deleted or disposable accounts may require approved reset support; never use real or shared accounts.

## Known limitations

- No sorting or pagination controls are part of this UI. Deleted users may show misleading controls and are covered by T126. Role API permissions are covered by T125/T132.