# T20 — Donors list and detail

| Field | Value |
| --- | --- |
| Test ID | T20 |
| Feature ID | F10 |
| Name | Open donor from list |

## Preconditions

- Admin logged in. At least one donor on stage (seed or prior add).

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | **Donations** → **Donors List** | `/admin/donors` table loads. |
| 2 | Open first donor (link/row action). | `/admin/donors/detail/[id]` shows donor fields without error. |