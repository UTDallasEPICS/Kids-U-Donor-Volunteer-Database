# T21 — Donors import UI

| Field | Value |
| --- | --- |
| Test ID | T21 |
| Feature ID | F10 |
| Name | Import page accepts file picker |

## Preconditions

- Admin logged in.
- Sample `.csv` or `.xlsx` matching column guidance on page.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | **Donations** → **Import** | `/admin/donors/import` with upload area and expected column list. |
| 2 | Upload valid sample file. Submit import. | Success summary or row errors listed; no unhandled 500. |