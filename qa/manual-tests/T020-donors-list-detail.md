# T20 — Donors list and detail smoke test

| Field      | Value                                      |
| ---------- | ------------------------------------------ |
| Test ID    | T20                                        |
| Feature ID | F10                                        |
| Name       | Open a known fictional donor from the list |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Identify an existing fictional QA donor before starting. Do not import or create a donor for this case.

## Test data

- Donor ID: record the existing stage QA donor's exact ID in the run record before execution.
- Record expected donor type, name/organization, email, status, and donation count from the same QA fixture snapshot.

## Steps

| Step | Action                                                      | Expected result                                                                                                                                                    |
| ---- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1    | In the admin sidebar, open **Donations** → **Donors List**. | `/admin/donors` loads and the known donor row displays the recorded type, name/organization, email, and status.                                                    |
| 2    | Select that donor's linked type cell.                       | URL is `/admin/donors/detail/<recorded-id>`; detail renders the same donor identity and recorded related-donation count without an error or redirect to not-found. |

## Cleanup

- No data changes; leave the donor untouched.

## Known limitations

- No pre-seeded donor ID or donor-detail fixture exists in this branch. This case is blocked until QA provides a stable existing stage donor ID and expected-value snapshot; do not replace it with an import/create step.
