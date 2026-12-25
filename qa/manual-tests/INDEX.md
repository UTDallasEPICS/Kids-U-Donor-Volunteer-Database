# Manual test index

| Test ID | Feature(s) | Name | Viewport-critical |
| --- | --- | --- | --- |
| T1 | F1, F3 | Volunteer login → dashboard | Yes |
| T2 | F1, F9 | Admin → donations list | No |
| T3 | F4 | Volunteer → Register For Event | Yes |
| T4 | F1, F8 | Admin login → admin dashboard | No |
| T5 | F1, F19 | Super admin login → super-admin dashboard | No |
| T6 | F1 | Volunteer blocked from `/admin` | No |
| T7 | F1 | Admin blocked from `/volunteers` | No |
| T8 | F1 | Signup new volunteer account | Yes |
| T9 | F1 | Unverified email cannot log in | Yes |
| T10 | F1 | Forgot password request | Yes |
| T11 | F2 | Account settings — update profile | Yes |
| T12 | F2 | Account settings — toggle 2FA | Yes |
| T13 | F4 | Register for an event (detail flow) | Yes |
| T14 | F5 | Check-In / Out — open log hours for event | Yes |
| T15 | F6 | Volunteer application — submit new | Yes |
| T16 | F6 | Volunteer application — view pending status | Yes |
| T17 | F3, F7 | Orientation slot pick (when invite exists) | Yes |
| T18 | F8 | Admin dashboard metrics and orientation widgets | No |
| T19 | F9 | Add donation — form loads (anonymous mode) | No |
| T20 | F10 | Donors list → donor detail | No |
| T21 | F10 | Donors import — upload UI | No |
| T22 | F11 | Grants list | No |
| T23 | F12 | Grantor list | No |
| T24 | F13 | Volunteers list | No |
| T25 | F13 | View Applications — pending tab | No |
| T26 | F13 | View Applications — open application detail | No |
| T27 | F14 | Admin Events — list and expand event | No |
| T28 | F13 | View Registrations (events overview) | No |
| T29 | F13 | Volunteer Logs | No |
| T30 | F16 | Background Checks — pending queue | No |
| T31 | F15 | View Orientations | No |
| T32 | F15, F19 | Add Orientation (super admin) | No |
| T33 | F17 | Admin mail — individual recipient | No |
| T34 | F18 | Export — download donors CSV | No |
| T35 | F19 | Promotion — change user role | No |
| T36 | F19 | Promotion — soft-delete and restore user | No |
| T37 | F1 | Logout | Yes |
| T38 | F1 | Login requires valid credentials | Yes |
| T39 | F1 | Deactivated account cannot log in | Yes |
| T40 | F1 | Login with 2FA enabled | Yes |

Every listed case is part of the manual catalog; pass/fail bar for port and prod is the full set (validated on stage). CI **required** vs **optional** automation will live under `qa/automated-tests/required` and `qa/automated-tests/optional` later—not in this table.

**Viewport-critical** = Yes → future E2E must assert this case at mobile/tablet/desktop breakpoints; manual runs stay desktop-only. Criteria: volunteer-facing flows and auth; admin desk workflows default No.