# T129 — Avatar upload validation

| Field | Value |
| --- | --- |
| Test ID | T129 |
| Feature ID | F2 |
| Name | Upload valid and invalid profile images |

## Preconditions

- Stage is deployed; signed-in user owns a disposable QA account.
- Required role: any authenticated account owner (`VOLUNTEER`, `ADMIN`, or `SUPER_ADMIN`).
- Record the current avatar URL/path before testing. Block execution if the account's prior avatar cannot be restored.

## Test data

- Fixture preparation: use only synthetic, non-personal images. Do not commit generated binaries unless the team approves a small canonical fixture.
- Generate one valid small image per supported MIME type: JPEG (`.jpg`, `image/jpeg`), PNG (`.png`, `image/png`), GIF (`.gif`, `image/gif`), and WebP (`.webp`, `image/webp`).
- Exact size boundary: produce a synthetic JPEG of exactly `2,097,152` bytes (`2 * 1024 * 1024`, the source-defined limit). A file of this size is accepted if MIME type and image payload are valid.
- Oversize: produce a synthetic PNG of exactly `2,097,153` bytes (`MAX_BYTES + 1`) with MIME `image/png`. It must be rejected.
- Unsupported: reuse `qa/test-data/imports/donors-valid.csv` or another documented non-image file; no image file with a renamed extension is valid without a matching MIME type.

## Fixture procedure

- With approved Python QA tooling, Pillow may be used locally to create 32×32 synthetic files, then append zero bytes as required to reach exact boundary sizes. Verify decodability and `stat -c%s`/`stat -f%z` size before upload. Avoid writing any credentials or personal images into the fixture directory.
- Example structure: `qa-t129-valid.jpg`, `qa-t129-valid.png`, `qa-t129-valid.gif`, `qa-t129-valid.webp`, `qa-t129-boundary.jpg`, and `qa-t129-oversize.png`.
- If Pillow or an approved image tool is unavailable, record this fixture-preparation blocker. Do not use personal photos or an unapproved download as a substitute.
- Do not commit the boundary or oversize binary files; prepare and delete them only in the approved QA workspace or test runner.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Upload each small valid JPEG, PNG, GIF, and WebP file through `/accountSetting`, one at a time. Reload after each upload. | HTTP 200 and success feedback; avatar renders and the saved `avatarPath` remains after reload. |
| 2 | Upload the exact `2,097,152`-byte JPEG boundary fixture. | HTTP 200 because source rejects only files greater than `MAX_BYTES`; avatar changes successfully and reload proves persistence. |
| 3 | Upload the exact `2,097,153`-byte PNG fixture. | HTTP 413 `File too large (max 2MB)`; previously saved avatar remains unchanged in UI, reload, and avatar data. |
| 4 | Attempt the unsupported CSV file from the browser picker. If the file picker prevents it, use an authorized local multipart POST with field `avatar`. | API returns HTTP 415 `Unsupported file type` for a non-image MIME type; previously saved avatar is unchanged. |

## Cleanup

- Restore the original avatar if approved storage cleanup is available.
- Delete generated fixture binaries after verification; do not leave boundary/oversize files or personal images in the branch.
- Block execution if no approved avatar restoration or account cleanup exists.

## Known limitations

- Source accepts MIME types `image/jpeg`, `image/png`, `image/gif`, and `image/webp` and the exact byte limit is `2,097,152`. It does not verify image dimensions or decode the file contents in its API checks.
- Browser file-picker behavior may prevent unsupported files; authorized multipart API testing is the fallback.