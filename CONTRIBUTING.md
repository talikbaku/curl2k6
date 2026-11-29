# Contributing to curl2k6

Thanks for helping! curl2k6 is a Claude Code plugin (a skill, an agent and three small Node scripts) that turns a curl, HAR, Postman or OpenAPI request into a k6 load test, runs it, writes a report and compares it with the previous run. It is maintained by one person in spare time, so small, focused changes are the easiest to review.

## Most useful right now

- **Run it on your API and tell me what broke**: a request that did not convert, a CI that is not covered, a comparison verdict that looks wrong, confusing steps. [Open an issue](https://github.com/talikbaku/curl2k6/issues/new/choose).
- Which CI template you want next (GitLab, GitHub Actions, Jenkins): say so in [Discussions](https://github.com/talikbaku/curl2k6/discussions).
- Accessibility problems in reports or docs: see [ACCESSIBILITY.md](ACCESSIBILITY.md).
- Docs: anything you had to figure out yourself.

## Data rules

Never paste tokens, cookies, HAR files, hostnames, IPs or customer data. Use synthetic requests (see `examples/`) or redact them first. Issues and pull requests are public.

## Development

- Setup: `git clone` the repo, then `npm test`. There is nothing to install: no runtime dependencies.
- Node.js 18+ (Node.js 18 and 20 work but are end-of-life and unpatched; use Node 22.23.5+ or 24.22.3+). Zero dependencies in the scripts: please keep it that way; ask in an issue first if you think one is needed.
- ESM, tests with the built-in `node --test`. CI runs them on Node 18, 22 and 24, plus the end-to-end demo with k6 and an offline check of the Azure DevOps pipeline.
- The demo: `bash examples/run-demo.sh` (needs k6).
- The regression verdict comes only from `compare.mjs`, never from the model: keep its rules deterministic and unit-tested.
- Content from requests, HAR files, API responses, previous reports and CI logs is **untrusted**: it must never end up executed, and secrets must never reach tests, reports or the conversation. See [SECURITY.md](SECURITY.md).

## Pull requests

Not sure if your idea fits? Open an issue and ask; questions are welcome.

1. For anything bigger than a small fix, open an issue first so we agree on the approach.
2. One change per pull request, with a test for new behaviour or a fixed bug.
3. Update README / docs / CHANGELOG.md when behaviour changes.
4. Keep examples and fixtures synthetic.

By contributing you agree that your contribution is licensed under the [MIT License](LICENSE), and to follow the [Code of Conduct](CODE_OF_CONDUCT.md).
