# T34 — Export donors CSV

| Field | Value |
| --- | --- |
| Test ID | T34 |
| Feature ID | F18 |
| Name | Download donors export |

## Preconditions

- Super admin (sidebar **Export**) or admin with `/admin/export` URL.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open `/admin/export`. | Three cards: Volunteers, Donors, Events. |
| 2 | Click export on **Donors**. | Browser downloads `donors_export_<date>.csv`; message **Export completed successfully!** |
| 3 | Open CSV. | Header row + donor rows (or headers only if empty DB). |