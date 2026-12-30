# T134 — Add Grant desktop viewport behavior

| Field      | Value                                             |
| ---------- | ------------------------------------------------- |
| Test ID    | T134                                              |
| Feature ID | F11                                               |
| Name       | Add Grant form remains usable at desktop viewport |

## Preconditions

- Stage is deployed; signed-in ADMIN or SUPER_ADMIN.
- Required role: `ADMIN` or `SUPER_ADMIN`.
- Desktop browser at exactly 1280×720 and 100% zoom. Viewport-critical: Yes; future E2E must also cover 390×844 and 768×1024.
- Do not submit; use fictional unsaved values.

## Test data

- Grant Name: `QA T134-<RUN_ID>-` padded with `G` until 80 characters total. Proposal Summary: repeat `QA proposal text ` and trim the final text to 500 characters. Do not submit the form.

## Steps

| Step | Action                                                                                                                                                     | Expected result                                                                             |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 1    | Open **Add a Grant**, enter the long test name and proposal summary, and scroll from Grant Information through Additional Information to **Submit Grant**. | Every section/input and the final action remain reachable without horizontal page overflow. |
| 2    | At the desktop viewport, use keyboard Tab from Grant Name through **Submit Grant**.                                                                        | Focus remains visible and reaches each field and the final action in sequence.              |
| 3    | Leave the page without submitting.                                                                                                                         | No grant is created.                                                                        |

## Cleanup

- Discard unsaved values; no data changes.

## Known limitations

- Manual baseline is exactly 1280×720 per this case. Future E2E must repeat the same assertions at 390×844 and 768×1024. T119 covers grantor modal issue #298.
