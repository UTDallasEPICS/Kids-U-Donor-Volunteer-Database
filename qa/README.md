# Kids-U manual QA

Manual test cases for the **current Next.js** app. Run on **stage** before prod releases unless you are learning the product locally.

After the **Nuxt** port, the same cases should drive full E2E automation (Playwright or equivalent). Devs own extending this catalog; this is a baseline inventory.

## Source of truth

Expected results come from the running app:

- `qa/features.md` (routes, nav labels, known doc mismatches)
- `app/` pages and sidebars
- `middleware.ts` role rules

`docs/functionalRequirements.md` only when it matches the code.

## Layout

```text
qa/
  features.md           # F1–F19 feature map
  manual-tests/
    INDEX.md            # All Test IDs
    T1-*.md …           # One file per case
  test-data/
    auth/               # Stage persona emails (passwords: team vault, not in repo)
```

## Stage personas

Create on stage (verified email; **2FA off** for most cases except T40):

| File | Role | Typical email in repo |
| --- | --- | --- |
| `test-data/auth/volunteer.json` | `VOLUNTEER` | `qa-volunteer@kids-u.org` |
| `test-data/auth/admin.json` | `ADMIN` | `qa-admin@kids-u.org` |
| `test-data/auth/super-admin.json` | `SUPER_ADMIN` | `qa-superadmin@kids-u.org` |

Copy `*.example.json` for extra users (e.g. unverified signup, 2FA-on).

Passwords for manual login on stage must match whatever was last written by seed (see [Stage migration lambda](#stage-migration-lambda-qa-seed)).

## Stage migration lambda (QA seed)

Stage DB seed runs in the **NPTS migration Lambda**, not in the Next.js container. This repo triggers it from `.github/workflows/deploy.yml` on push to `stage` (and `main` for prod) when migrations run.

### GitHub (repo settings)

| Name | Value | Purpose |
| --- | --- | --- |
| `SEED_MIGRATION` | `true` | Lambda payload includes `"seed": true` so `prisma db seed` runs after migrate. If `false` or unset, QA users are never (re)created. |

### Lambda environment variables

Configure on the **stage** migration function: `npts-migration-<REPOSITORY>-stage` (see `vars.REPOSITORY` in GitHub). These are read at **seed runtime** inside the Lambda sandbox that unpacks `prisma/` from the migration zip. Do not commit secret values.

| Variable | Stage value | Required when seeding QA users |
| --- | --- | --- |
| `SEED_ENV` | `stage` | Yes. QA personas seed only when `SEED_ENV` is `local` or `stage`. Any other value (including `prod`) skips `seedQaUsers`. |
| `SEED_VOLUNTEER_PASSWORD` | strong password | Yes on stage if `SEED_MIGRATION=true`. Login email: `qa-volunteer@kids-u.org`. |
| `SEED_ADMIN_PASSWORD` | strong password | Yes on stage if `SEED_MIGRATION=true`. Login email: `qa-admin@kids-u.org`. |
| `SEED_SUPER_ADMIN_PASSWORD` | strong password | Yes on stage if `SEED_MIGRATION=true`. Login email: `qa-superadmin@kids-u.org`. |

Password rules (same as signup): 8+ characters, uppercase, lowercase, number, special character. Store values in your secrets manager / Lambda env encryption; share with the team vault used for manual QA.

`DATABASE_URL` (and any other vars Prisma already needs to migrate) must remain set on the Lambda as today—this doc does not replace NPTS migration setup.

### Prod migration Lambda

Set `SEED_ENV=prod` on `npts-migration-<REPOSITORY>-prod` (recommended). With `SEED_MIGRATION=true`, `prisma db seed` on prod is a **no-op** for both QA users and demo fixtures (John Doe, mock applications/SSNs, etc.)—only `SEED_ENV=local` or `stage` runs those modules.

### Demo fixture seed (stage only)

When `SEED_ENV=stage`, seed also loads **legacy demo data** from `prisma/seed/add_mock_*.ts`: fictional locations, `john.doe@example.com`, dated events, volunteer applications with **fake SSNs**, pending background checks, attendance. Mostly idempotent (skips duplicates). Fine for **internal** stage QA; do not rely on stage as a clean copy of prod. Manual tests should prefer `qa-*@kids-u.org` personas over `@example.com` rows.

### Behavior on re-deploy

Each successful seed **upserts** the three QA users by email and **replaces** `User.password` with a new bcrypt hash from the current `SEED_*` values. Changing a secret and redeploying (with seed) rotates QA passwords on stage.

Implementation: `prisma/seed/add_qa_users.ts`, emails in `prisma/seed/qa_personas.ts` (kept aligned with `test-data/auth/*.json`).

## How to run a case

1. Open `manual-tests/Tn-*.md`.
2. Start from preconditions (usually `/` on stage).
3. Execute steps; record pass/fail and notes in your tracker.
4. Before a prod deploy, all required Playwright tests must pass. Required Playwright coverage will live under `qa/automated-tests/production` later.

## Adding cases

1. Align with `features.md` (add row if new surface).
2. Add `T<n>-<slug>.md` and a row in `manual-tests/INDEX.md`.
3. Prefer one user goal per case; link Feature IDs `F1`, `F2`, …

## Future E2E (Nuxt)

Do not automate until manual cases stabilize. When automating:

- One spec per Test ID (`Tn-*.md` → `tn-*.spec.ts`).
- Seed data and personas mirror `test-data/auth`.
- Run regression on **stage** after deploy.

### Viewports (automated only)

**Manual** runs use a single comfortable desktop width on stage. Do not duplicate every case at multiple breakpoints by hand.

**E2E** owns responsive checks:

1. Every automated spec in `automated-tests/production` must pass at a default desktop viewport (e.g. 1280×720).
2. Every case marked **Viewport-critical** = Yes must also pass at defined breakpoints (recommend **390×844** mobile and **768×1024** tablet) using the same steps and expectations as the manual case.
3. Cases with **Viewport-critical** = No need only the desktop viewport in CI unless you add an optional wider matrix later.

Responsive failures in E2E block merge / release the same as functional failures. Updating a flow: change the manual case first, then the spec; flip **Viewport-critical** in `INDEX.md` if mobile is required for that journey.
