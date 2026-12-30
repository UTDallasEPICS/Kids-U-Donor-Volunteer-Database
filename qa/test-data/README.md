# Stage test personas

Passwords live in team vault — never commit them. On **local**, use `.env` + `pnpm seed`. On **stage**, the migration Lambda sets the same users when `SEED_MIGRATION=true` and Lambda env has `SEED_ENV=stage` plus the three `SEED_*_PASSWORD` vars — see `qa/README.md` (Stage migration lambda). Emails must match the JSON files below.

| File                    | Role          |
| ----------------------- | ------------- |
| `auth/volunteer.json`   | `VOLUNTEER`   |
| `auth/admin.json`       | `ADMIN`       |
| `auth/super-admin.json` | `SUPER_ADMIN` |

`*.example.json` — copy for extra cases (2FA-on, unverified, etc.).

## Import fixtures

Fictional CSV files for donor and grant import testing are in `imports/`. They use reserved `.invalid` email addresses and contain no credentials or real personal information. Read `imports/README.md` before importing; fixtures create records and must be cleaned up before reuse. Save the grant CSV fixtures as `.xlsx` copies for the current grants import page.

Source-derived expected CSV headers and known donor-export values are documented in `exports/README.md`. Volunteer/event expected values must come from controlled fictional records for the run and should be coordinated with the volunteer/event QA owner.

## Run IDs

Where a manual case uses `<RUN_ID>`, replace it with a date plus a short unique suffix, for example `20261229-A`. Reuse it within that test run and choose a new value after cleanup/rerun. Do not put personal data in the suffix.

Manual tests reference these emails in preconditions.
