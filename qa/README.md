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

Do not automate until manual cases stabilize. When automating:

- One spec per Test ID (`Tn-*.md` → `tn-*.spec.ts`).
- Seed data and personas mirror `test-data/auth`.
- Run regression on **stage** after deploy.

### Viewports (automated only)

**Manual** runs use a single comfortable desktop width on stage. Do not duplicate every case at multiple breakpoints by hand.

**E2E** owns responsive checks:

1. Every case marked **Release** = Yes in `manual-tests/INDEX.md` must pass at a default desktop viewport (e.g. 1280×720).
2. Every case marked **Viewport-critical** = Yes must also pass at defined breakpoints (recommend **390×844** mobile and **768×1024** tablet) using the same steps and expectations as the manual case.
3. Cases with **Viewport-critical** = No need only the desktop viewport in CI unless you add an optional wider matrix later.

Responsive failures in E2E block merge / release the same as functional failures. Updating a flow: change the manual case first, then the spec; flip **Viewport-critical** in `INDEX.md` if mobile is required for that journey.