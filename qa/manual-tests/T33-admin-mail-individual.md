# T33 — Admin mail to individual

| Field | Value |
| --- | --- |
| Test ID | T33 |
| Feature ID | F17 |
| Name | Send templated mail to one address |

## Preconditions

- Admin logged in. SMTP/Mailtrap configured on stage.

## Test data

- Recipient: your team inbox (not prod users)

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | **Mail** → `/admin/mail`. | Recipient type **Individual**; template dropdown. |
| 2 | Enter recipient email, pick **Thank You** (or any), edit subject/body, send. | Success message; email arrives; entry in history section if loaded. |