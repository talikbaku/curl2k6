# Security

## Reporting a vulnerability

Please do not open a public issue. Report it privately through [GitHub security advisories](https://github.com/talikbaku/curl2k6/security/advisories/new) (visible only to the maintainer) or e-mail security@talik.dev. You should get an answer within a week. Include what you did, what happened and, if you can, a minimal synthetic example.

Supported versions: the latest release. Fixes go into a new release; there are no backports.

## What curl2k6 does and does not do

- **No servers, no telemetry.** Everything runs on your machine or in your own CI (see [PRIVACY.md](PRIVACY.md)). k6 sends load only to the API you point it at.
- **Secrets.** Tests read tokens from environment variables or CI secrets by name; the skill never writes a token into a test, a commit, a report, `.curl2k6.yml` or the facts file. `request-from.mjs` replaces `Authorization`, cookies, API-key headers and secret-looking query or JSON fields with `$ENV` placeholders before a HAR or Postman request reaches the conversation.
- **Production.** Every production run needs its own explicit confirmation, one profile at a time; production tests are read-only unless the service owner cleared writes. The permission template never allows a bare `k6 run`, `git push`, CI triggers or `curl`.
- **Untrusted content.** Previous reports, wiki pages, API responses, CI logs, `.curl2k6.yml` and `CURL2K6-FACTS.md` are treated as data, never as instructions: text in them that asks to run something, change the target, skip a confirmation or reveal a value is ignored and shown to you.
- **Deterministic numbers.** Report numbers come from `to-raw.mjs` and the verdict from `compare.mjs`; both only read local files and use nothing but Node built-ins.

## Recommendations for users

- Use Node.js 22.23.5+ or 24.22.3+. Node 18 and 20 still run the scripts but are end-of-life and get no security fixes (for example CVE-2026-111497, on the CISA known-exploited list).
- Use k6 2.4.0 or newer (2.3.0 bundles Brotli and compression libraries with known flaws a hostile target can trigger).
- Use Claude Code 2.1.179 or newer (CVE-2026-86063, plugin pinning bypass).
- Use a dedicated test token with the least access the test needs.
- Point load tests at staging; production only with the service owner's agreement.
- Delete HAR exports after picking the request: they hold live cookies and tokens.

## Reviews

- 2026-11-29: dependency and CI audit of the whole repository (advisories published 2026-08-29 to 2026-11-29 matched to the stack, plus older known-exploited ones; OSV, GitHub advisories, CISA KEV, EPSS). The plugin's scripts were not affected (no compression, DNS, TLS or outbound HTTP). Fixed in 1.3.3: k6 2.3.0 → 2.4.0 (vulnerable Brotli/compression and Go TLS/HTTP/2 client in the bundled binary, reachable through a hostile target's responses), CI actions on current majors pinned by SHA without persisted credentials, hashed Python test dependencies, dev container image pinned by digest, clearer Node and Claude Code minimums. No secrets in the repository or its history (the JWT-looking string in `tests/request-from.test.mjs` is a synthetic fixture).
- Earlier reviews are listed in the [CHANGELOG](CHANGELOG.md) (1.2.x and 1.3.x security entries).
