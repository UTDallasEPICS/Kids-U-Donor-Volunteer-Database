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

## How to run a case

1. Open `manual-tests/Tn-*.md`.
2. Start from preconditions (usually `/` on stage).
3. Execute steps; record pass/fail and notes in your tracker.
4. Before a prod deploy, all cases marked **Release** in `INDEX.md` must pass on stage.

## Adding cases

1. Align with `features.md` (add row if new surface).
2. Add `T<n>-<slug>.md` and a row in `manual-tests/INDEX.md`.
3. Prefer one user goal per case; link Feature IDs `F1`, `F2`, …

## Future E2E (Nuxt)

Do not automate until manual cases stabilize. When automating: one spec per Test ID, seed data mirrors `test-data/auth`, run regression post-deploy on stage.