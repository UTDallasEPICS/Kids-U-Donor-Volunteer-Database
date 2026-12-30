# Manual test index

T41–T52 have been reported as Luis's cases but are not present in this branch snapshot. This range remains reserved; do not assign replacement cases until those files are brought into the branch.

| Test ID | Feature(s)        | Name                                                     | Viewport-critical |
| ------- | ----------------- | -------------------------------------------------------- | ----------------- |
| T1      | F1, F3            | Volunteer login → dashboard                              | Yes               |
| T2      | F1, F9            | Admin donations-list navigation smoke test               | No                |
| T3      | F4                | Volunteer → Register For Event                           | Yes               |
| T4      | F1, F8            | Admin login and dashboard navigation smoke test          | No                |
| T5      | F1, F19           | Super-admin login and dashboard navigation smoke test    | No                |
| T6      | F1                | Volunteer blocked from `/admin`                          | No                |
| T7      | F1                | Admin blocked from volunteer module                      | No                |
| T8      | F1                | Signup new volunteer account                             | Yes               |
| T9      | F1                | Unverified email cannot log in                           | Yes               |
| T10     | F1                | Forgot password and account-existence response           | Yes               |
| T11     | F2                | Account settings — update profile                        | Yes               |
| T12     | F2, F1            | Account settings — enable and disable 2FA                | No                |
| T13     | F4                | Register for an event (detail flow)                      | Yes               |
| T14     | F5                | Check-In / Out — open log hours for event                | Yes               |
| T15     | F6                | Volunteer application — submit new                       | Yes               |
| T16     | F6                | Volunteer application — view pending status              | Yes               |
| T17     | F3, F7            | Orientation slot pick (when invite exists)               | Yes               |
| T18     | F8                | Admin dashboard widgets smoke test                       | No                |
| T19     | F9                | Donation form and donor modes smoke test                 | No                |
| T20     | F10               | Open a known fictional donor from the list               | No                |
| T21     | F10               | Donor CSV file-picker smoke test                         | No                |
| T22     | F11               | Grants list columns and detail smoke test                | No                |
| T23     | F12               | Grantor list and known add-path limitation               | No                |
| T24     | F13               | Volunteer list/detail read-only smoke                    | No                |
| T25     | F13               | View Applications — pending tab                          | No                |
| T26     | F13               | View Applications — open application detail              | No                |
| T27     | F14               | Events list/control read-only smoke                      | No                |
| T28     | F13, F14          | Event registration exact read-only overview              | No                |
| T29     | F13               | Volunteer Logs                                           | No                |
| T30     | F16               | Background Checks — pending queue                        | No                |
| T31     | F15               | View Orientations                                        | No                |
| T32     | F15, F19          | Add Orientation (super admin)                            | No                |
| T33     | F17               | Individual mail exact capture and persistent history     | No                |
| T34     | F18               | Three-card CSV export page and download controls         | No                |
| T35     | F19               | Super admin role change with reload verification         | No                |
| T36     | F19               | Deactivate and restore account and original role         | No                |
| T37     | F1                | Logout clears browser session only                       | Yes               |
| T38     | F1                | Invalid credentials remain generic                       | Yes               |
| T39     | F1, F19           | Deactivated account cannot authenticate                  | Yes               |
| T40     | F1                | 2FA gate after password                                  | Yes               |
| T100    | F1                | Unauthenticated route and API matrix                     | Yes               |
| T101    | F1, F18, F19      | Representative role page/API access matrix               | Yes               |
| T102    | F1                | Reset tokens, complexity, and consumed-link validation   | Yes               |
| T103    | F1, F2            | 2FA resend, expiry, and persistence                      | Yes               |
| T104    | F8                | Controlled dashboard fixture, metrics, and states        | No                |
| T105    | F9                | Create donation for existing donor                       | No                |
| T106    | F9, F10           | Create donation with new donor                           | No                |
| T107    | F9                | Anonymous cash and in-kind donation                      | No                |
| T108    | F9                | Edit donation and verify persistence                     | No                |
| T109    | F9                | Cancel and confirm donation deletion                     | No                |
| T110    | F10               | Create individual and organization donors                | No                |
| T111    | F10               | Edit and delete donor records                            | No                |
| T112    | F10               | Import valid fictional donor CSV                         | No                |
| T113    | F10               | Donor import invalid files and rows                      | No                |
| T114    | F11, F12          | Grant CRUD and grantor association                       | No                |
| T115    | F11               | Grant import mappings, banner skip, and re-import        | No                |
| T116    | F12               | Create grantor from Grantor List (#299)                  | No                |
| T117    | F11, F12          | Create grantor from Add a Grant                          | No                |
| T118    | F12               | Edit, cancel, and soft-delete grantor                    | No                |
| T119    | F12               | Grantor modal viewport and scrolling (#298)              | Yes               |
| T120    | F18               | Volunteer, donor, and event CSV contents and security    | No                |
| T122    | F17               | Controlled bulk recipient sets and history               | No                |
| T123    | F17               | Mail validation and complete/partial failure counts      | No                |
| T124    | F19               | Promotion exact search, filters, cancellation, success   | No                |
| T125    | F1, F19           | Unauthorized role mutation and stale-session checks      | No                |
| T126    | F1, F19           | Deactivation, restoration, role rejection, and sessions  | No                |
| T127    | F19               | Super-admin controlled reporting and known limitations   | No                |
| T128    | F2                | Profile editing, duplicates, and rejected values         | No                |
| T129    | F2                | Avatar formats, exact size limit, and cleanup            | No                |
| T130    | F9                | Donation required fields block submission                | No                |
| T131    | F1, F17           | Unauthenticated/VOLUNTEER mail and history authorization | No                |
| T132    | F19               | Super-admin self-protection and recovery blocker         | No                |
| T133    | F9, F10, F11, F12 | Four-list empty and failure/recovery sequences           | No                |
| T134    | F11               | Add Grant desktop viewport behavior                      | Yes               |
| T135    | F10               | Donor required fields                                    | No                |
| T136    | F11               | Grant required and range validation                      | No                |
| T137    | F12               | Grantor required fields and email validation             | No                |
| T138    | F14               | Event/location create, edit, cancel, delete              | No                |
| T139    | F13               | Volunteer detail edit and blocked hard-delete            | No                |

Every listed case is part of the manual catalog; record pass/fail only after executing it on stage. CI **required** vs **optional** automation will live under `qa/automated-tests/required` and `qa/automated-tests/optional` later—not in this table.

**Viewport-critical** = Yes → future E2E must assert this case at mobile/tablet/desktop breakpoints; manual runs stay desktop-only. Criteria: volunteer-facing flows and auth; admin desk workflows default No.
