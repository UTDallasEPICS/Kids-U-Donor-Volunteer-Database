# T033 — Admin mail to individual

| Field | Value |
| --- | --- |
| Test ID | T033 |
| Feature ID | F17 |
| Name | Send templated mail to one address |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Transport interception is configured so the controlled inbox receives exactly the test message and cannot relay to real addresses.
- Required role: `ADMIN` or `SUPER_ADMIN`.

## Test data

- Recipient: one controlled test inbox only; never an actual client, employee, or fictional persona inbox.
- Run-specific subject: `QA individual mail T033 <RUN_ID>`.
- Run-specific body: `QA T033 controlled-body-<RUN_ID>; no real recipient content.`

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Open **Mail** at `/admin/mail`. | Composer, Individual recipient option, template dropdown, and history load. |
| 2 | Record sandbox and history counts. Enter the controlled inbox, choose **Thank You**, edit the subject to the run-specific value and the body to the run-specific value, and send exactly once. | Exactly one sandbox message is captured for that unique subject. Its recipient, subject, and body match submitted values. No duplicate or additional run-specific message is captured. |
| 3 | Refresh mail history and reload `/admin/mail`. | Exactly one new history entry persists for the run-specific subject. It shows `recipientType=individual`, the controlled recipient, `totalRecipients=1`, `successCount=1`, `failureCount=0`, and a matching timestamp. |

## Cleanup

- Remove captured messages and history entries only under team mail-sandbox policy.
- Do not delete shared mail history or user records.

## Known limitations

- Block execution if transport-level interception or a controlled inbox is unavailable.
- T123 covers partial/failed delivery. The composer can report success for HTTP 200 even when delivery failures are recorded by the API.