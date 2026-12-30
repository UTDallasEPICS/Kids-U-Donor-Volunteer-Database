# T32 — Add Orientation (super admin)

| Field | Value |
| --- | --- |
| Test ID | T32 |
| Feature ID | F15, F19 |
| Name | Create orientation session |

## Preconditions

- Super admin logged in. At least one location from `/api/locations/get`.

## Test data

- `qa/test-data/auth/super-admin.json`

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | **Events** → **Add Orientation** | `/admin/orientations/add_orientation`. |
| 2 | **Edit** orientation form: fill in all fields, click **save**. | Orientation is created successfully; logs are updated. |
