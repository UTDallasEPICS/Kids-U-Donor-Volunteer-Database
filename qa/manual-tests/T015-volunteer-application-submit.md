# T15 — Submit volunteer application

| Field | Value |
| --- | --- |
| Test ID | T15 |
| Feature ID | F6 |
| Name | First-time volunteer application submit |

## Preconditions

- Volunteer with no existing application (`/api/volunteer/application/check` → `NONE`), or use fresh QA volunteer.


## Test data

- Dedicated volunteer without application

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | **Apply** → **Volunteer Application**. | Application form visible. |
| 2 | Fill required fields through confirm step. Submit. | Status becomes **PENDING** (or equivalent UI). Form not editable as fresh draft without **edit** affordance per UI. |