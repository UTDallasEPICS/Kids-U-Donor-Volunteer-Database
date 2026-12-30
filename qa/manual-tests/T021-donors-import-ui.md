# T21 — Donors import UI

| Field | Value |
| --- | --- |
| Test ID | T21 |
| Feature ID | F10 |
| Name | Donor CSV file-picker smoke test |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Use committed fixture `qa/test-data/imports/donors-valid.csv`; do not submit it in this case.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | In the admin sidebar, open **Donations** → **Import**. | `/admin/donors/import` shows the file picker, upload area, and column guide. |
| 2 | Click the upload area and select `qa/test-data/imports/donors-valid.csv`. | Filename appears and **Import Now** becomes enabled. |
| 3 | Leave the page without selecting **Import Now**. | No import is submitted and donor data is unchanged. |

## Known limitations

- This verifies only CSV selection, not XLS/XLSX support or import behavior. The UI column guide differs from parser fields; T112–T113 cover outcomes. Do not select **Import Now** here.
