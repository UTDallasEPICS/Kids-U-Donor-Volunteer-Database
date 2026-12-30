# T037 — Logout

| Field      | Value                         |
| ---------- | ----------------------------- |
| Test ID    | T037                          |
| Feature ID | F1                            |
| Name       | Logout clears browser session |

## Preconditions

- Stage is deployed; verified QA user is signed in.
- Required role: any authenticated role (`VOLUNTEER`, `ADMIN`, or `SUPER_ADMIN`).
- Browser DevTools available to inspect cookie deletion, Network, redirects, and API responses.

## Test data

- Matching disposable QA persona from `qa/test-data/auth/`; do not use a client account.
- A representative protected page and read-only API for the role, as applicable.

## Steps

| Step | Action                                                                                                                                | Expected result                                                                                                                                                                                                                                                                      |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1    | From the top bar, select **Logout**. Record only cookie names and deletion status; never record or paste the cookie value.            | Logout returns HTTP 200 and lands on `/`. Authentication cookie `token` and handled logout cookie names are deleted.                                                                                                                                                                 |
| 2    | Reload `/`, then navigate directly to a protected page for the role (for example `/volunteers` or `/admin/donations`).                | Protected page redirects to `/` and does not display protected content.                                                                                                                                                                                                              |
| 3    | In Network tools, call a protected read-only API that was accessible before logout, such as `/api/auth/me` or `/api/admin/donations`. | API returns HTTP 401/403 as appropriate, with no protected data returned. The browser has no usable session cookie.                                                                                                                                                                  |
| 4    | If approved security verification is available, replay a previously captured JWT directly after logout.                               | Document whether middleware rejects the replay: source only deletes the cookie and does not maintain a server-side revocation denylist, so an otherwise valid JWT may remain cryptographically valid. This is a source-indicated revocation limitation, not passing logout behavior. |

## Cleanup

- No data changes. Sign in again only if further testing requires it.

## Known limitations

- Browser logout and server-side JWT revocation are separate controls. Current logout is cookie clearing only; previously issued JWTs are not revoked by this endpoint.
