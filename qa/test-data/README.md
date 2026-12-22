# Stage test personas

Passwords live in team vault / GitHub secrets later for E2E — never commit passwords.

| File | Role |
| --- | --- |
| `auth/volunteer.json` | `VOLUNTEER` |
| `auth/admin.json` | `ADMIN` |
| `auth/super-admin.json` | `SUPER_ADMIN` |

`*.example.json` — copy for extra cases (2FA-on, unverified, etc.).

Manual tests reference these emails in preconditions.