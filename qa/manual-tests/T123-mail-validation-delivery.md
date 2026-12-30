# T123 — Mail validation and delivery failures

| Field | Value |
| --- | --- |
| Test ID | T123 |
| Feature ID | F17 |
| Name | Mail validation and failure status are accurate |

## Preconditions

- Stage mail transport redirects every attempt to an isolated controlled sandbox.
- Signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Partial-failure execution requires deterministic mixed sandbox outcomes and an isolated fictional recipient fixture; otherwise mark it blocked.

## Test data

- Controlled success recipient: one fictional/sandbox-routed address.
- Malformed recipient: `not-an-email`.
- Complete-failure recipient: a sandbox-provided address or failure mode that reliably returns a send exception.
- Partial-failure fixture: only if the sandbox can deterministically fail selected fictional addresses; otherwise do not execute.
- Blank subject and blank body are separate values; no real recipient is used.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Select Individual. Leave recipient empty and submit a nonblank subject/body independently. | UI blocks no-recipient submission; API direct POST without `to` returns HTTP 400 `Recipient email is required for individual emails`; no delivery or mailLog is created. |
| 2 | Restore subject/body, enter `not-an-email`, and submit. | UI/API reject malformed recipient; direct POST returns HTTP 400 `Invalid email address`; no delivery or mailLog is created. |
| 3 | Restore a valid controlled recipient, submit once with blank subject, and independently once with blank body. | Direct POST returns HTTP 400 `Missing required fields: subject and body are required`; UI also blocks blanks; neither attempt creates a delivery or successful-send history entry. |
| 4 | Submit one valid individual message to the controlled success recipient. | Sandbox captures exactly one message; API HTTP 200 has `count=1`, `total=1`; history has `totalRecipients=1`, `successCount=1`, `failureCount=0`. |
| 5 | If complete-failure sandbox behavior is deterministic, submit once to the documented failure recipient. | No sandbox delivery succeeds; API HTTP 200 may still be returned with `count=0`, `total=1`, and history `successCount=0`, `failureCount=1`. Composer success based only on HTTP 200 is a defect and must not be reported as successful delivery. |
| 6 | If an approved mixed-outcome fixture exists, select an isolated bulk recipient set containing a known deterministic success and known deterministic failure, and send once. | Exactly `totalRecipients` attempts; sandbox success and failure counts match API `successCount` plus `failureCount`; there are no unintended recipients or duplicate deliveries. History is persisted once with exact attempted/success/failed counts. |

## Cleanup

- Remove sandbox captures and mail logs only under approved QA policy.
- No shared database or real recipient cleanup is required unless the fixture itself was provisioned; use isolated fixture cleanup if it was.

## Known limitations

- Complete-failure and partial-failure cases remain blocked without deterministic sandbox behavior.
- The endpoint always creates a mailLog after `sendMail` attempts even when failures occur, and returns HTTP 200 for partial/complete failure. UI success feedback is therefore misleading when failures exist.