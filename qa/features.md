# Feature inventory

Source of truth is the current code: App Router pages, `middleware.ts`, admin/volunteer/super-admin sidebars, and API routes. `docs/functionalRequirements.md` is used only when it matches that implementation. Where they disagree, test the code.

Nav labels below are the strings testers click.

## Role routing

| Role | Home after login | Middleware |
| --- | --- | --- |
| `VOLUNTEER` | `/volunteers` | `/volunteers/*` only among app modules. `/admin` and `/super-admin` redirect home. |
| `ADMIN` | `/admin` | `/admin/*`. Cannot open `/volunteers` or `/super-admin`. |
| `SUPER_ADMIN` | `/super-admin` | `/super-admin/*` and `/admin/*`. |

Unauthenticated users hitting protected pages go to `/?redirect=<path>`. Login requires a verified email. Deactivated accounts (`deletedAt`) cannot log in. Optional 2FA sends a 6-digit email code.

`/accountSetting` is available to any logged-in role via the top-bar Profile Settings menu.

## Features

| ID | Feature name | Pages | What the code does today |
| --- | --- | --- | --- |
| F1 | Login and authentication | `/`, `/signup`, `/forgot-password`, `/verification/verify-email`, `/verification/verify-2fa`, `/verification/reset-password` | Login with email and password. Signup collects first name, last name, email, password, confirm password. Password rule: 8+ chars, upper, lower, number, special. Unverified users cannot log in. Forgot password emails a reset link. |
| F2 | Account settings | `/accountSetting` | Edit avatar, full name, email, phone. Toggle 2FA. No address fields and no in-page password change; password reset is the forgot-password flow. |
| F3 | Volunteer dashboard | `/volunteers` | Heading `Welcome back, Volunteer`. Shows total hours, events attended, upcoming events, orientation invitation/slot picker when an invite exists, social links. No gallery load on this page. | Register for events | Check-in/Check-Out |
| F4 | Volunteer event registration | `/volunteers/registration`, `/volunteers/registration/event_registration` | Sidebar **Register For Event**. Lists events from `/api/events/get`, marks registered| Displays even details |
| F5 | Volunteer hours | `/volunteers/check_in_out`, `/volunteers/check_in_out/table`, `/volunteers/check_in_out/clockinPage` | Sidebar **Check-In / Out**. Lists registered events. Clock-in page supports live clock in/out and manual check-in/out times, then **Log Hours**. |
| F6 | Volunteer application | `/volunteers/apply` | Sidebar **Apply** → **Volunteer Application**. Multi-field form; status `NONE` / `PENDING` / `APPROVED` / `REJECTED`. `/volunteers/apply/background-check` still exists, but the sidebar Background Check item is commented out. |
| F7 | Volunteer orientation | `/volunteers` (invite UI), `/volunteers/orientation` | Live path is the dashboard invitation and slot confirm (`/api/volunteer/orientation/options`, `/select`). `/volunteers/orientation` exists and is not in the volunteer sidebar. |
| F8 | Admin dashboard | `/admin` | Counts: grants, donors, volunteers, hours, average donation, pending grants. Orientation reminders and orientation tasks. Task list API `/api/admin/dashboard/box6` currently returns `[]` and mutations are disabled. |
| F9 | Donations | `/admin/donations`, `/admin/donations/add`, `/admin/donations/detail/[id]` | Sidebar **Donations** → **Donations List** / **Add a Donation**. Table columns: Donor Type, Donor, Amount, Date, Campaign, Method, Type. Add form uses donor modes from the page (including anonymous / new / existing). |
| F10 | Donors | `/admin/donors`, `/admin/donors/add`, `/admin/donors/detail/[id]`, `/admin/donors/import` | Sidebar **Donors List**, **Add a Donor**, **Import**. Import accepts `.xlsx`, `.xls`, `.csv`. |
| F11 | Grants | `/admin/grants`, `/admin/grants/add`, `/admin/grants/detail/[id]`, `/admin/grants/import` | Sidebar **Grants List**, **Add a Grant**, **Import**. List columns in the page: Grantor, Status, Purpose, Start Date, End Date, Amount Awarded. |
| F12 | Grantors | `/admin/grants/grantor`, `/admin/grants/grantor/add`, `/admin/grants/grantor/detail/[id]` | Sidebar **Grantor List**. Add page exists at `/admin/grants/grantor/add` even if not listed as its own sidebar row. |
| F13 | Volunteer admin | `/admin/volunteer`, `/admin/volunteer/[id]`, `/admin/volunteer/logs`, `/admin/events/overview`, `/admin/volunteer/application`, `/admin/volunteer/application/[id]` | Sidebar **Volunteers List**, **Volunteer Logs**, **View Registrations**, **View Applications**. Applications have pending / approved / rejected tabs, search, reject with reason. |
| F14 | Events (admin) | `/admin/events`, `/admin/events/add-event` | Sidebar **Events**. Page lists events, locations, registrations; create/edit/delete and location management live on `/admin/events`. `/admin/events/add-event` also exists. |
| F15 | Orientations (admin) | `/admin/orientations/view_orientations`, `/admin/orientations/add_orientation` | Admin sidebar has **View Orientations** only. Super-admin sidebar also has **Add Orientation**. Admin dashboard drives orientation invites/reminders via `/api/admin/orientation/*`. |
| F16 | Background checks | `/admin/volunteer/background-check`, `/admin/volunteer/background-check/[id]/print`, `/admin/volunteer/background-check/print-all`, `/admin/background-check`, `/admin/background-check/history` | Admin sidebar **Background Checks** goes to `/admin/volunteer/background-check` (pending approve/reject). Extra pages `/admin/background-check` and `/history` exist and are not in the admin sidebar. Super-admin volunteer submenu currently omits Background Checks. |
| F17 | Admin mail | `/admin/mail` | Sidebar **Mail**. Recipients: individual email, all volunteers, or all admins. Templates: thank-you, reminder, fundraising, announcement, custom. History via `/api/admin/mail/history`. |
| F18 | Data export | `/admin/export` | Page exports CSV for **Volunteers**, **Donors**, **Events** (`/api/admin/{volunteer,donors,events}/export`). Super-admin sidebar has **Export**. Admin sidebar does not. Route is still under `/admin`, so an admin who opens the URL is not blocked by middleware. |
| F19 | Super admin | `/super-admin`, `/super-admin/promote` | Super-admin dashboard plus **Promotion**: search/filter users, change role, soft-delete, restore. Super-admin reuses admin module pages. |

## Pages present but not primary nav

| Path | Note |
| --- | --- |
| `/volunteers/Mail`, `/volunteers/Mail/NewMail` | Not in volunteer sidebar. UI uses hardcoded sample rows and `next/router`. Do not treat as the live mail feature; live mail is F17. |
| `/volunteers/orientation` | Exists; volunteer orientation QA should start from F3 invite UI unless a later change adds nav. |
| `/admin/events/add-event` | Exists; primary events UI is `/admin/events`. |
| `/admin/background-check`, `/admin/background-check/history` | Exist; sidebar uses `/admin/volunteer/background-check`. |

## Docs that must not drive expected results

| Doc claim | Code |
| --- | --- |
| Signup asks for Full Name | First name and last name fields |
| Profile edits address; reset password on settings | Name, email, phone, avatar, 2FA only |
| Volunteer check-in is manual only, no clock in/out | Clock in/out and manual entry both exist |
| Volunteer dashboard shows event gallery | No gallery fetch on `/volunteers` |
| Admin task list is stored per admin | `box6` is stubbed |
| Grants list includes representative, name, and several due-date columns | Current list columns are the six in F11 |
| Export is filtered Grants and Donors | Unfiltered CSV for volunteers, donors, events |
| Volunteer mail module | Admin `/admin/mail` is the implemented mail UI |
