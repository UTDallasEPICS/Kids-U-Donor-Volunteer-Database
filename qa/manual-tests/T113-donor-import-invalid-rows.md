# T113 — Donor import invalid files and rows

| Field | Value |
| --- | --- |
| Test ID | T113 |
| Feature ID | F10 |
| Name | Donor import reports invalid input accurately |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Use disposable files and unique fictional IDs; no real donor data.
- Confirm all fixture supporter IDs and emails are absent; record donor/donation counts before each import.

## Test data

- `qa/test-data/imports/donors-invalid.csv` and `donors-mixed.csv`.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Record counts. Upload `donors-invalid.csv`, which contains an unterminated quoted field. | CSV parse fails before row processing; UI shows an error (currently generic because it reads `message` while API returns `error`). Donor and donation counts are unchanged; neither fixture ID exists. |
| 2 | In a clean dataset, record counts and upload `donors-mixed.csv`. | First row imports; second fails on duplicate unique supporterId. UI shows generic success even though API reports one imported of two; record this separately as misleading feedback. |
| 3 | Refresh Donors List, inspect both emails/supporter ID, and inspect the first donor's detail/donation history. | Exactly one donor exists for supporter ID `QA-T113-DUPLICATE`, linked only to `qa-t113-first@example.invalid`; exactly one $12.00 CSV_IMPORT donation exists. No second donor/person, no $24.00 donation, and no existing record was overwritten. |
| 4 | Compare counts to the pre-import baseline. | After mixed import, donor count +1, donation count +1, total donation amount +$12.00. |

## Cleanup

- Delete the $12.00 donation first, then the imported donor; remove its linked Person if donor deletion leaves it orphaned. Verify counts return to baseline before rerun.

## Known limitations

- A syntactically valid CSV with missing headers is deliberately excluded: importer does not validate required headers and may create blank records. The UI success string is not proof of full-row success; rely on list/detail data and counts.
