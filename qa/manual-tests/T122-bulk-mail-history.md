# T122 — Bulk mail and history

| Field | Value |
| --- | --- |
| Test ID | T122 |
| Feature ID | F17 |
| Name | Send controlled bulk mail and verify history |

## Preconditions

- Execution is blocked unless an isolated fictional recipient dataset and transport-level interception guarantee that every message stays in a controlled sandbox.
- Stage SMTP configuration and real credentials are not changed for this test.
- Signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.

## Test data

- Volunteer recipients: `qa-t122-vol-1-<RUN_ID>@example.invalid`, `qa-t122-vol-2-<RUN_ID>@example.invalid`, both role `VOLUNTEER` and active.
- Deactivated volunteer: `qa-t122-vol-deleted-<RUN_ID>@example.invalid`, role `VOLUNTEER`, deletedAt set.
- Admin recipients: `qa-t122-admin-1-<RUN_ID>@example.invalid`, `qa-t122-admin-2-<RUN_ID>@example.invalid`, both role `ADMIN` and active.
- Deactivated admin: `qa-t122-admin-deleted-<RUN_ID>@example.invalid`, role `ADMIN`, deletedAt set.
- Super-admin control: `qa-t122-super-<RUN_ID>@example.invalid`, role `SUPER_ADMIN`.
- Unique subjects: `QA-T122-<RUN_ID>-volunteers`, `QA-T122-<RUN_ID>-admins`, and `QA-T122-<RUN_ID>-custom`.

## Source selection rules

- All Volunteers selects every `User.role=VOLUNTEER`; it does not filter deletedAt. Expected attempted set is the 3 volunteer addresses, including the deleted volunteer.
- All Admins selects every `User.role=ADMIN`; it does not filter deletedAt or exclude deleted accounts. Expected attempted set is the 3 admin addresses, including the deactivated admin.
- SUPER_ADMIN is excluded from All Admins and All Volunteers because only exact role `ADMIN` or `VOLUNTEER` is queried.
- Actual recipient addresses must be sandbox-routed; source does not guarantee a transport rewrite. Execution remains blocked until transport interception is proven.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Verify Thank You, Reminder, Fundraising, Announcement, and Custom Message populate editable subject/body fields. Edit one or more fields and confirm Custom preserves entered subject/body. | All five selections populate fields; edited fields remain editable and custom content is preserved in the send payload. |
| 2 | Select All Volunteers, use the run-specific volunteer subject/body, and send exactly once through the sandbox. | Exactly 3 attempted deliveries; sandbox captures exactly 3 unique volunteer-recipient messages if delivery succeeds, no admin/Super Admin/deleted-exclusion surprise, and no duplicates. History records `recipientType=volunteers`, `totalRecipients=3`, `successCount=3`, `failureCount=0`. |
| 3 | Select All Admins, use the admin subject/body, and send exactly once. | Exactly 3 attempted deliveries; captured set contains all 3 ADMIN users including the deactivated account and excludes both volunteers and the SUPER_ADMIN. History records `totalRecipients=3`, `successCount=3`, `failureCount=0`. Whether All Admins should include SUPER_ADMIN or deactivated users is unresolved; source currently includes deactivated ADMIN users and excludes SUPER_ADMIN. |
| 4 | Refresh history and reload `/admin/mail`. | Volunteer/admin entries persist newest-first, in descending `sentAt` order. Each entry matches subject/body/recipient type/count fields. If approved fixture volume permits, create over 100 logs and verify history returns the latest 100; otherwise mark this subcheck blocked. |

## Cleanup

- Remove sandbox captures and mail logs only through approved QA cleanup.
- Restore or remove all fictional accounts through approved dataset reset; do not modify shared stage users.

## Known limitations

- Bulk send is blocked until isolated users and transport interception guarantee no real deliveries.
- Deactivated and SUPER_ADMIN inclusion rules are unresolved business requirements but source behavior is exact as documented.