# T119 — Grantor modal viewport and scrolling

| Field | Value |
| --- | --- |
| Test ID | T119 |
| Feature ID | F12 |
| Name | Grantor modal fields and actions remain reachable |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Desktop browser at exactly 1280×720 and 100% zoom. Use unique fictional contact values but do not submit them.
- Viewport-critical: Yes; future E2E also checks 390×844 and 768×1024.

## Test data

- Primary Contact Name `QA T119 Contact`; email `qa-t119-<RUN_ID>@example.invalid`; temporary fictional title, phone, address, and website.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | From Grantor List, choose **Add New Grantor**. On `/admin/grants/grantor/add`, open **Select Grantor** and choose **Add New Grantor**. | Modal opens with contact, title, email, phone, mailing address, website, and **Add Grantor** controls. |
| 2 | Reach the first and last fields and **Add Grantor** using keyboard and pointer scrolling. | Every field and the action can be reached without clipping or overlap. |
| 3 | Press Escape; do not select **Add Grantor**. | MUI Modal invokes its `onClose`; modal closes and no grantor is created. |

## Cleanup

- No persisted data; discard temporary values.

## Known limitations

- Issue #298 reports clipping/overflow at 100% zoom on this legacy Grantor List entry path. Intended behavior remains full field/action reachability; deferred until after Nuxt migration. T117 covers persistence via the separate Add a Grant dialog.