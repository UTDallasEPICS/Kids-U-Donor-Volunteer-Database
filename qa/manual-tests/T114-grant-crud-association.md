# T114 — Grant CRUD and grantor association

| Field | Value |
| --- | --- |
| Test ID | T114 |
| Feature ID | F11, F12 |
| Name | Create, edit, and delete a grant |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Before starting, provision the grantor using the API-backed **Add a Grant** → **Add New Grantor** modal with the contact name, title, email, and website below. Confirm no grant references it; record its ID and keep it through this test.

## Test data

- Grantor setup: enter name `Taylor Morgan QA T114 <RUN_ID>`; expected organization name is the full string, representative first name `Taylor`, and representative last name `Morgan QA T114 <RUN_ID>`. Title `Program Officer`; email `qa-t114-grantor-<RUN_ID>@example.invalid`; website `https://example.invalid/qa-t114`.
- Grant: name `QA T114 Grant <RUN_ID>`; status Pending; requested `1250`; awarded `500`; purpose General; start `2027-01-01`; end `2027-12-31`; quarter 1; funding area/use area General; proposal due `2027-11-30`; application type New; internal owner `QA Owner`; restriction `QA restricted`; matching requirement `QA match`; proposal summary `QA proposal T114`; multi-year/acknowledgement/renewal false.
- Edit values: name `QA T114 Grant Edited <RUN_ID>`; awarded amount `525`.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Record grant count and grantor ID. Open **Add a Grant**, select the prepared grantor, fill all grant fields above, and submit once. | Success alert appears. Exactly one grant with the unique name is added; count increases by one. |
| 2 | Refresh Grants List and open the new grant detail. | All entered grant fields persist, including requested $1,250 and awarded $500. Intended behavior: selected grantor/contact appears in detail and Grantor column shows organization name. Record missing association or grant-name display as source-indicated defects. |
| 3 | Change name and awarded amount to the specified edit values; save and reload. | Edited values persist; requested amount, status, dates, purpose, quarter, funding/use area, owner, restriction, matching requirement, summary, and flags remain unchanged. Original grantor association remains linked. |
| 4 | Wait until **Delete** is enabled, select it, and cancel the confirmation. Refresh list/detail. | Grant remains with edited values and its original grantor association. |
| 5 | Select **Delete** again and confirm. Refresh Grants List and open the old detail URL/API. | Grant is absent; detail page shows not-found and detail GET returns HTTP 404. Grant count returns to baseline; associated grantor remains in active Grantor List and Add a Grant selector. |

## Cleanup

- If grant deletion fails, preserve IDs/evidence and use approved QA cleanup. After successful grant deletion, verify the grantor still appears in active list and selector. Soft-delete it only if created solely for this test and approved cleanup can handle related records.

## Known limitations

- Source-indicated defects: grant create API does not persist selected grantor association; list rows show grant name under the Grantor heading. Intended relationship/display assertions remain failures if unmet. Do not weaken them. No list search/sort/pagination controls are visible.