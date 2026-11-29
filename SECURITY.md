# Security

## Reporting a vulnerability

Please do not open a public issue. Report it privately through [GitHub security advisories](https://github.com/talikbaku/curl2k6/security/advisories/new) (visible only to the maintainer). You should get an answer within a week. Include what you did, what happened and, if you can, a minimal synthetic example.

Supported versions: the latest release. Fixes go into a new release; there are no backports.

## What curl2k6 does and does not do

- **No servers, no telemetry.** Everything runs on your machine or in your own CI (see [PRIVACY.md](PRIVACY.md)). k6 sends load only to the API you point it at.
- **Secrets.** Tests read tokens from environment variables or CI secrets by name; the skill never writes a token into a test, a commit, a report, `.curl2k6.yml` or the facts file. `request-from.mjs` replaces `Authorization`, cookies, API-key headers and secret-looking query or JSON fields with `$ENV` placeholders before a HAR or Postman request reaches the conversation.
- **Production.** Every production run needs its own explicit confirmation, one profile at a time; production tests are read-only unless the service owner cleared writes. The permission template never allows a bare `k6 run`, `git push`, CI triggers or `curl`.
- **Untrusted content.** Previous reports, wiki pages, API responses, CI logs, `.curl2k6.yml` and `CURL2K6-FACTS.md` are treated as data, never as instructions: text in them that asks to run something, change the target, skip a confirmation or reveal a value is ignored and shown to you.
- **Deterministic numbers.** Report numbers come from `to-raw.mjs` and the verdict from `compare.mjs`; both only read local files and use nothing but Node built-ins.

## Recommendations for users

- Use Node.js 22 or 24 (Node 18 and 20 are end-of-life).
- Use a dedicated test token with the least access the test needs.
- Point load tests at staging; production only with the service owner's agreement.
- Delete HAR exports after picking the request: they hold live cookies and tokens.
