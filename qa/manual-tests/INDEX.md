# Manual test index

| Test ID | Feature(s) | Name | Release | Viewport-critical |
| --- | --- | --- | --- | --- |
| T1 | F1, F3 | Volunteer login → dashboard | Yes | Yes |
| T2 | F1, F9 | Admin → donations list | Yes | No |
| T3 | F4 | Volunteer → Register For Event | Yes | Yes |
| T4 | F1, F8 | Admin login → admin dashboard | Yes | No |
| T5 | F1, F19 | Super admin login → super-admin dashboard | Yes | No |
| T6 | F1 | Volunteer blocked from `/admin` | Yes | No |
| T7 | F1 | Admin blocked from `/volunteers` | Yes | No |
| T8 | F1 | Signup new volunteer account | Yes | Yes |
| T9 | F1 | Unverified email cannot log in | Yes | Yes |
| T10 | F1 | Forgot password request | Yes | Yes |
| T11 | F2 | Account settings — update profile | Yes | Yes |
| T12 | F2 | Account settings — toggle 2FA | No | Yes |
| T13 | F4 | Register for an event (detail flow) | Yes | Yes |
| T14 | F5 | Check-In / Out — open log hours for event | Yes | Yes |
| T15 | F6 | Volunteer application — submit new | Yes | Yes |
| T16 | F6 | Volunteer application — view pending status | Yes | Yes |
| T17 | F3, F7 | Orientation slot pick (when invite exists) | No | Yes |
| T18 | F8 | Admin dashboard metrics and orientation widgets | Yes | No |
| T19 | F9 | Add donation — form loads (anonymous mode) | Yes | No |
| T20 | F10 | Donors list → donor detail | Yes | No |
| T21 | F10 | Donors import — upload UI | Yes | No |
| T22 | F11 | Grants list | Yes | No |
| T23 | F12 | Grantor list | Yes | No |
| T24 | F13 | Volunteers list | Yes | No |
| T25 | F13 | View Applications — pending tab | Yes | No |
| T26 | F13 | View Applications — open application detail | Yes | No |
| T27 | F14 | Admin Events — list and expand event | Yes | No |
| T28 | F13 | View Registrations (events overview) | Yes | No |
| T29 | F13 | Volunteer Logs | Yes | No |
| T30 | F16 | Background Checks — pending queue | Yes | No |
| T31 | F15 | View Orientations | Yes | No |
| T32 | F15, F19 | Add Orientation (super admin) | No | No |
| T33 | F17 | Admin mail — individual recipient | No | No |
| T34 | F18 | Export — download donors CSV | Yes | No |
| T35 | F19 | Promotion — change user role | No | No |
| T36 | F19 | Promotion — soft-delete and restore user | No | No |
| T37 | F1 | Logout | Yes | Yes |
| T38 | F1 | Login requires valid credentials | Yes | Yes |
| T39 | F1 | Deactivated account cannot log in | No | Yes |
| T40 | F1 | Login with 2FA enabled | No | Yes |

**Release** = recommended minimum before prod until the team expands the set.

**Viewport-critical** = Yes → future E2E must assert this case at mobile/tablet/desktop breakpoints; manual runs stay desktop-only. Criteria: volunteer-facing flows and auth; admin desk workflows default No.