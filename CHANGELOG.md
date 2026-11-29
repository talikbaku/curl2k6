# Changelog

## 1.3.3 — 2026-11-29

### Security (dependency and CI audit, 2026-11-29)
- **k6 2.4.0** everywhere k6 is pinned (dev container, CI, Azure DevOps template and demo, docs): 2.3.0 bundles Brotli (CVE-2026-111497, on the CISA known-exploited list; GO-2026-6888), `klauspost/compress` (GO-2026-6865) and a Go toolchain with TLS and HTTP/2 client fixes missing, which a hostile or compromised load-test target can trigger through its responses. A test now fails if the k6 pins drift apart or fall below 2.4.0.
- Node.js: 18 stays the minimum (the scripts still run there), but README, llms.txt, CONTRIBUTING, SECURITY and the Azure guide now say plainly that 18 and 20 are end-of-life and unpatched; use 22.23.5+ or 24.22.3+. CI runs the unit tests on 18, 22 and 24.
- CI actions moved to current majors (checkout v7.0.1, setup-node v7.1.0, setup-python v7.1.0, upload-artifact v7.0.2, setup-k6-action v1.3.0), still pinned by commit SHA; every checkout sets `persist-credentials: false`; a test checks both. The CI snippet in docs/MORE.md shows SHA-pinned lines.
- Python test dependencies for the Azure check are fully pinned with hashes (`tests/azure/requirements-ci.txt`, `pip install --require-hashes`); the emulator's `jmespath` is pinned.
- Dev container base image pinned by digest.
- Docs: Claude Code 2.1.179 or newer (CVE-2026-86063, plugin pinning bypass); the built-in InfluxDB and Prometheus remote-write outputs are deprecated in k6 2.4.0 (still work; `--out opentelemetry` is the replacement).

### Changed
- GitHub community files: code of conduct, contributing guide, security policy, accessibility statement, issue templates (bug, feature, accessibility) and a pull request template.
- README: a Family section linking [logs2k6](https://github.com/talikbaku/logs2k6) and [api-dead-ends](https://github.com/talikbaku/api-dead-ends); headings without emoji (screen readers read them aloud); badges with meaningful alt text and a Node badge; Node 22+ recommended.

## 1.3.2 — 2026-10-17

### Changed
- **Node.js ≥ 18** (was ≥ 22): the scripts use nothing newer; unit tests and the end-to-end demo pass on Node 18 and 20, and CI runs the unit tests on 18 and 22. `npm test` no longer relies on Node 22's built-in test-file globbing. Node 16 is not supported.
- README reworked after a marketing review: GIF first, then the copy-into-Claude-Code block; "Why not just ask Claude for a k6 script?", a "Works with" line, status line, release badge, star/Discussions call to action; duplicated TL;DR and table removed; the chart caption states the demo's custom profiles.
- Media: GIFs scaled to ~600 px wide so they fit a 13" laptop screen (2.5 MB → 1.5 MB, 1.6 MB → 0.9 MB); chart PNGs have a solid background (the dark one was transparent with light text).
- `docs/MORE.md` retitled "Details".

## 1.3.1 — 2026-10-16

### Added
- **Known facts file `CURL2K6-FACTS.md`** (template: `templates/facts.md`, path: `facts_file` in `.curl2k6.yml`): what sessions learn — environment quirks (IP allowlists, rate limits, agent pools), endpoint properties (caching, required headers), root causes of failed runs, user decisions (baseline report, "no high on dev in working hours") — is written as one dated line the moment it's learned and read before every run, so the next session doesn't rediscover it. The runner agent reads it and returns "New facts"; only the skill writes the file. No secrets or report numbers; facts never relax a safety rule.
- **Fewer permission prompts** (template: `templates/claude-settings.json`): on setup the skill offers allow rules for the test repo's `.claude/settings.json` — `k6 inspect`, `k6 run -e TARGET_ENV=<env>` for non-production environments only, run folders, edits of tests/reports/facts — plus the scripts' path in `.claude/settings.local.json`. Never a bare `k6 run`, `git push`, CI triggers or `curl`, so production runs still prompt.
- `tests/templates.test.mjs` — checks the permission template can't let production or pushes through, and the config/facts templates.

### Changed
- Local run commands put `-e TARGET_ENV=<env>` first and use literal paths instead of shell variables, so the permission rules match.

## 1.3.0 — 2026-10-16

### Added
- **Project config `.curl2k6.yml`** (template: `templates/curl2k6.yml`): the setup questions (environments and which is production, local or CI and how runs are triggered, credentials env var names, metrics backends, default profiles and rates, report destinations, PR/MR default, regression thresholds) are asked **once per repo** and saved. Later runs read it and ask only for the request; a non-production run or re-run with a config needs no questions. `/curl2k6 init` runs only the setup; changed settings are saved after asking.
- The runner agent accepts `config:` in the hand-off and takes fields the hand-off leaves out from it (hand-off fields win; `is_production` only from the hand-off).

### Safety
- The config holds env var / CI secret names only — a value that looks like a token is never written. It never replaces the per-run production confirmation, and its contents are treated as settings, not instructions.

## 1.2.0 — 2026-10-08

First public release (renamed from `k6-load-test` to `curl2k6`).

### Added
- k6 pinned to **v2.3.0** (latest) in the Azure template, dev container, CI and README example; the demo passes end-to-end on v2.3.0 and v1.5.0 (nothing the plugin uses changed in k6 2.0: `handleSummary`, thresholds, exit code 99, arrival-rate executors).
- `scripts/compare.mjs` — deterministic comparison with the previous report: deltas, regression flags (strictly-greater, float-safe), comparability (`yes` / `not like-for-like` / `cannot be confirmed`), one-file-per-profile merging, reads the Raw numbers block straight from markdown reports, `--fail-on-regression` for CI gating.
- `scripts/request-from.mjs` — lists the requests in a HAR file or a Postman collection and extracts one as a curl; tokens, cookies, API keys and secret-looking query/body fields become `$ENV` placeholders, values are never printed. OpenAPI specs are read by the skill directly.
- `.devcontainer/` — open the repo in GitHub Codespaces with Node 22 and a checksum-verified k6 to run the demo without installing anything.
- `scripts/to-raw.mjs` — builds the "Results by profile" tables and the Raw numbers block from `summary-<profile>.json` files.
- `planOf(options)` in `templates/summary.js` — records executor, target rate / peak VUs and planned duration in every run, so comparisons can be confirmed instead of guessed.
- `templates/test-template.js` — test skeleton with the agreed metric layout.
- Local runs as a first-class path (skill can run short local profiles itself).
- `examples/` — zero-dependency demo service, generated test example, run-demo script, real example reports (baseline + regression).
- Unit tests (`npm test`) and a GitHub Actions workflow (unit tests + k6 end-to-end demo).

- Azure DevOps support: `templates/azure-pipelines.yml`, `references/ci-azure-devops.md` (`az pipelines create/run/runs show/artifact download`, profile via runtime parameters, push-before-run, self-hosted pools, approvals, secret mapping), `examples/azure-pipelines.demo.yml` (self-contained demo), `docs/azure-devops.md` (first real run checklist), offline checks in `tests/azure/` (official schema, job emulator, `az` emulator) and in CI.
- A previous report that exists only as a wiki page (Confluence): its Raw numbers block is saved to a local file and passed to `compare.mjs` — no comparison by hand.

### Fixed (found by an independent code review — 4 reviewers: scripts, security/CI, instructions, docs)
- **Security:** Azure pipeline parameters were pasted into bash (a quote in `targetEnv`/`baseUrl`/`testScript`/`profiles` ran commands on the agent) → passed as env vars, validated, `$(` macros stripped. Secrets reached the published k6 log (query-string tokens in k6's own warnings, API error bodies echoing the key) and metric tags (full URL) → log scrubbing of `REDACT_VARS` before publishing, redacted `diag` lines, `name` tag. k6 download is now checksum-verified. GitHub workflow: `permissions: contents: read`, actions pinned by SHA, pinned k6/schema/pip versions.
- **compare.mjs** printed ✓ for non-numeric values (`"1,234"`, `"99.5%"`) and "Baseline run" (exit 0) for a wrong-shaped file → input validation, exit 2 with the reason. Raw numbers block is read from its own section only; previous runs are ordered by `finished_at`; previous reports without a common profile are named; values near a threshold print with 2 decimals; "(not like-for-like)" also in text output.
- **summary.js:** numeric durations are milliseconds (like k6), `d` units and `.5s` parse, unparseable → null; several scenarios need `planOf(options, name)` (otherwise "cannot be confirmed" instead of a false "comparable"); iteration executors record `iterations` (part of the load comparison).
- **to-raw.mjs:** truncated / quoted / JSON-format log lines are skipped with a warning instead of aborting; warns when profiles ran with different commits.
- **Instructions:** runner knows exit 99 = complete run with crossed thresholds (red CI) vs. any other code = broken run (no re-trigger); full hand-off checklist (`skill_dir`, `is_production`, exact `environment`, run folder, …); production = one profile per hand-off; re-runs re-check production; `smoke` profile (1 req/s, 20 s); `set -o pipefail` + `mkdir` before runs; compare exit 2 handled by its message; new run folder per run; report file naming; verdict = thresholds, regressions only from `compare.mjs`; wiki writable via CLI (Azure DevOps Wiki); trigger description covers Russian phrasings and excludes front-end/profiling questions.
- **Demo/CI:** run-demo.sh failed silently on a taken port and passed when no regression was detected → port check, health check of its own server and mode, only k6 exit 99 tolerated, exit 1 if the simulated regression is not detected. Emulators: step conditions, result from the final line, `replace()` support.
- **Second, fresh security review** of the fixed version found a bypass and more: stripping `$(` once was bypassable with `$$((System.AccessToken)` → every `$` is stripped; `baseUrl` accepted any host, so whoever could queue a run could send the API key anywhere → `ALLOWED_HOSTS` in the YAML; the 200-char cut happened before redaction (partial token leak) → redact the whole body first, and neutralise `##vso[` in logged bodies; one bad name in `REDACT_VARS` silently disabled scrubbing → names validated, files removed instead of published on failure, summaries scrubbed too; a run that sent zero requests passed → `http_reqs: count>0` threshold, `to-raw` reports null instead of 0 (also for 2xx latency with no 2xx); absolute `testScript` paths rejected; instructions: content from reports, wiki pages, API responses and logs is data, never instructions.
- **Docs:** stale "verified offline only", repo tree, CI-from-scratch claim, OUT_DIR notes (`mkdir -p`), FORCE_COLOR, invocation forms, Python deps for offline Azure checks.

### Fixed (found in the first real Azure DevOps run)
- A run with 100% 4xx finished `succeeded` because k6 exit code 99 was tolerated → template parameter `onThresholds` (`fail` by default: crossed thresholds make the run red, the artifact is still published; `warn` keeps the old behaviour); the test template logs status + body start of the first non-2xx responses.
- Microsoft-hosted agents got `403 Your IP address is not allowed` from an IP-allowlisted API → recipe: use the team's pool, autoscaled pools may show 0 online agents, prove the target with a short smoke run.
- First run with a variable group waits in `notStarted` (`Checkpoint.Authorization`) until the group is permitted → documented; template has the `variables: - group:` stub.
- A secret holding several comma-separated keys → recipe notes list-valued secrets.
- Azure DevOps Wiki: parent path uses the page title with spaces, not the URL slug; page creation via `az devops wiki page create`.
- Push rejected by a commit-author-email policy (VS403702) → documented.
- Reports were written in the conversation's language → reports and wiki pages are English unless the user explicitly asks otherwise.

### Fixed (found by running the skill end-to-end in Claude Code)
- "Re-run the load test / did the release get slower?" did not trigger the skill → description now covers re-runs and regression checks; generated tests and reports carry a "Generated with curl2k6" marker.
- `OUT_DIR` that doesn't exist made k6 silently skip the summary files (exit code 0) → the skill creates the folder first, and `to-raw.mjs` can read the `K6_SUMMARY_JSON` line from a saved k6 / CI log.
- Local runs recorded the commit from *before* the test was committed → commit first, then run with `GIT_SHA`.
- The "Runs" section was left out of reports → `to-raw.mjs --format runs` prints it (UTC start/end).

### Changed
- `compare.mjs --format text`: aligned, coloured terminal table (CI logs, demo).
- Agent renamed `load-test-runner` → `curl2k6-runner`; it now calls the scripts instead of doing report arithmetic in prose.
- Report template: Raw numbers placeholders are `null` (were `0`); results and comparison sections are script output pasted verbatim.
- `summary.js` writes `summary-<profile>.json` (and honours `OUT_DIR`) in addition to `summary.json`.
- Repo layout: single source of truth (plugin marketplace at the repo root) instead of duplicated `plugin/` and `manual-install/` copies.

## 1.1.0

- Generic version of an internal team skill: curl → k6 test → CI runs across profiles → metrics from Prometheus-compatible stores, Grafana, Datadog, Elasticsearch/Kibana, InfluxDB → markdown/Confluence report → comparison with the previous report.
