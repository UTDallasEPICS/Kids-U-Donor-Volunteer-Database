# T28 — View Registrations overview

| Field | Value |
| --- | --- |
| Test ID | T28 |
| Feature ID | F13, F14 |
| Name | Admin sees event registrations |

## Preconditions

- Admin logged in. Event with at least one registration.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | **Volunteers** → **View Registrations** | `/admin/events/overview`. Breadcrumb includes **View Registrations**. |
| 2 | Table lists events/registrations. | Registered volunteers visible for seeded event. |
| 3 | Click **View Registrations** for an event. | `/admin/events/registrations?eventId=…`. Table lists registered volunteers for that event. |