# T38 — Invalid credentials

| Field | Value |
| --- | --- |
| Test ID | T38 |
| Feature ID | F1 |
| Name | Bad password rejected |

## Preconditions

- Browser at `/`.

## Steps

| Step | Action | Expected result |
| --- | --- | --- |
| 1 | Valid email, wrong password. **Sign In**. | Error e.g. invalid email or password; remain on `/`. |
| 2 | Unknown email, any password. | Same class of error; no stack trace in UI. |