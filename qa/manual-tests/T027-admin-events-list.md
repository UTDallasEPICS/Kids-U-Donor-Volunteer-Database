# T027 — Admin Events page

| Field      | Value                       |
| ---------- | --------------------------- |
| Test ID    | T027                        |
| Feature ID | F14                         |
| Name       | Events list read-only smoke |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- No mutations are performed in this smoke case.

## Test data

- Approved isolated empty dataset for empty-list coverage, and one fictional event for control inspection.

## Steps

| Step | Action                                                      | Expected result                                                                                                                                                |
| ---- | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | Open **Events** → **Events** in the isolated empty dataset. | `/admin/events` completes loading and renders a successful empty result or existing no-events copy; it does not present a failed GET as successful empty data. |
| 2    | Restore normal data and open a fictional event card.        | Card displays event name/date/location/background-check state, and Manage, Edit, and Delete controls are present.                                              |
| 3    | Open **Manage** and close it.                               | Manage view shows either registered volunteers or a no-registrations empty state; no event, registration, or location is changed.                              |
| 4    | Block the events GET and reload.                            | Loading failure/error is distinct from an HTTP 200 empty list. Restore the request and reload normally.                                                        |

## Cleanup

- No data changes. Restore request blocking and use T138 for event/location mutation coverage.

## Known limitations

- Empty-state execution is blocked if an isolated empty dataset is unavailable. T138 owns create/edit/delete and location behavior.
