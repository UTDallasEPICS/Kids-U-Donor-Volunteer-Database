# T19 — Add donation form

| Field | Value |
| --- | --- |
| Test ID | T19 |
| Feature ID | F9 |
| Name | Donation form and donor modes smoke test |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Do not submit the form; no data changes are required.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | **Donations** → **Add a Donation**. | `/admin/donations/add` loads with donor mode options. |
| 2 | Select Anonymous, New, and Existing modes in turn. | Anonymous shows no donor fields; New shows donor details; Existing shows Donor Email. |
| 3 | Select **Cancel**. | Returns to `/admin/donations`; no record is created. |

## Known limitations

- Smoke/navigation only. T105–T109 cover donation creation and CRUD. Campaign and Fund are free-text fields, not managed lists.