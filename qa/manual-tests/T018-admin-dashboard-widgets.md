# T18 — Admin dashboard widgets

| Field | Value |
| --- | --- |
| Test ID | T18 |
| Feature ID | F8 |
| Name | Admin dashboard loads metrics and orientation sections |

## Preconditions

- Admin logged in.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | On `/admin`, wait for data. | Total Grants, Total Donors, volunteer hours, average donation, pending grants areas populate without persistent error toast. |
| 2 | Scroll orientation reminders / tasks sections if present. | Lists render (may be empty). No infinite loading. |
| 3 | Note task list UI if visible. | Adding/toggling tasks may no-op — API `box6` is stubbed; document if UI still shows add control. |