# Stage test personas

Passwords live in team vault — never commit them. On **local**, use `.env` + `pnpm seed`. On **stage**, the migration Lambda sets the same users when `SEED_MIGRATION=true` and Lambda env has `SEED_ENV=stage` plus the three `SEED_*_PASSWORD` vars — see `qa/README.md` (Stage migration lambda). Emails must match the JSON files below.

| File | Role |
| --- | --- |
| `auth/volunteer.json` | `VOLUNTEER` |
| `auth/admin.json` | `ADMIN` |
| `auth/super-admin.json` | `SUPER_ADMIN` |

`*.example.json` — copy for extra cases (2FA-on, unverified, etc.).

Manual tests reference these emails in preconditions.