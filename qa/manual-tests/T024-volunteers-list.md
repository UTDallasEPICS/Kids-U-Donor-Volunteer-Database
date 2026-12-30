# T024 — Admin volunteers list

| Field      | Value                             |
| ---------- | --------------------------------- |
| Test ID    | T024                              |
| Feature ID | F13                               |
| Name       | Volunteers roster read-only smoke |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- No changes are made to records.

## Test data

- Empty-list check: approved isolated empty dataset or request-blocked observation.
- Detail check: one dedicated fictional volunteer record; no shared/login persona.

## Steps

| Step | Action                                                                  | Expected result                                                                                                                              |
| ---- | ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | Open **Volunteers** → **Volunteers List** in an approved empty dataset. | `/admin/volunteer` completes loading and renders a successful empty result. It does not display a failed API request as an empty list.       |
| 2    | Block or fail the volunteer-list GET and reload.                        | Loading ends with an error/loading-failure indication; no rows are incorrectly presented as successful empty data.                           |
| 3    | Restore requests and open a dedicated fictional volunteer if available. | `/admin/volunteer/[id]` shows the volunteer detail and representative Personal, Work/Education, Preferences & Skills, and Compliance fields. |

## Cleanup

- Restore request blocking and use no Delete/Save/Cancel mutation. Log out.

## Scope

- Independent read-only list/detail navigation smoke only. T139 owns save/reload/cancel/hard-delete behavior. This case overlaps Luis's assigned volunteer-list/detail work only for reconciliation; Luis's T041–T052 files are not assumed locally.

## Known limitations

- Empty-state execution is blocked if an isolated empty dataset is unavailable. Failed requests must be recorded separately from successful empty responses.
