# T131 — Unauthorized admin mail access

| Field | Value |
| --- | --- |
| Test ID | T131 |
| Feature ID | F1, F17 |
| Name | Non-admin cannot access administrative mail |

## Preconditions

- Stage is deployed; private unauthenticated session and signed-in disposable VOLUNTEER session are available.
- Transport interception is confirmed and guaranteed to prevent real delivery before any send request is attempted.
- Required roles: unauthenticated and `VOLUNTEER`.

## Test data

- Protected page `/admin/mail`.
- Send endpoint `POST /api/send-mail/post`.
- Read-only history endpoint `GET /api/admin/mail/history`.
- Payload: `{"recipientType":"individual","to":"<controlled-inbox>","subject":"QA authorization check T131","body":"Authorization test","from":"<controlled-sender>"}`.
- Controlled inbox and sender are fictional/sandbox-routed only.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | In an unauthenticated private session, open `/admin/mail`. | Middleware redirects to `/` and no composer/history is exposed. |
| 2 | In the unauthenticated session, send the exact POST payload to `/api/send-mail/post`. | Middleware returns HTTP 401 `Unauthorized`; no delivery attempt or mailLog/history mutation occurs. |
| 3 | In the unauthenticated session, GET `/api/admin/mail/history`. | HTTP 401 `Unauthorized`; no mail history is returned and no mutations occur. |
| 4 | As VOLUNTEER, open `/admin/mail`. | Page middleware redirects to `/volunteers`; composer/history are not shown. |
| 5 | As VOLUNTEER, GET `/api/admin/mail/history`. | `/api/admin` middleware returns HTTP 403 `Forbidden`; no history records are returned or mutated. |
| 6 | As VOLUNTEER, POST the exact send payload only after transport interception is confirmed. | Intended result is HTTP 403 with zero send attempts and no mailLog. Source indicates the send endpoint is authenticated but has no role check, so it may accept the authenticated VOLUNTEER and send to the controlled inbox. Record this as a source-indicated security defect and verify no unauthorized real recipient exists. |

## Cleanup

- Remove intercepted test messages and any mailLog rows created for the attempted test only under approved QA policy.
- Log out both sessions; do not modify shared history or user records.

## Known limitations

- `/api/send-mail/post` is middleware-authenticated but not restricted to ADMIN/SUPER_ADMIN and the handler has no role check.
- `/api/admin/mail/history` is protected by `/api/admin` middleware and should reject VOLUNTEER with 403.
- Execution of the send step is permanently blocked unless transport-level sandbox interception is independently confirmed; never send to real recipients.