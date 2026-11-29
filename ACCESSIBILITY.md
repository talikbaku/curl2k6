# Accessibility

curl2k6 should be usable by everyone, including people who use screen readers, magnifiers, high contrast, or only a keyboard. This file says what works today, what does not yet, and how to tell me about a barrier.

## Supported environments

| Part | What to expect |
|---|---|
| Claude Code | curl2k6 runs inside Claude Code, in a terminal. Questions, confirmations and results are plain text in the conversation; how well that works with a screen reader depends on your terminal and on Claude Code. |
| Reports | Markdown with headings and tables (`templates/report.md`): works with screen readers in any Markdown viewer, editor, GitHub, Confluence or Azure DevOps Wiki. Verdicts are words ("regression", "not like-for-like", "unconfirmed"), never colour alone. |
| Scripts | `to-raw.mjs`, `compare.mjs` and `request-from.mjs` print plain text tables and sentences; no colour. |
| README images | The GIFs and charts have text alternatives (`alt`) that describe what they show; the p95 chart's alt text lists every number in it. The chart has light and dark versions with solid backgrounds. |
| Documentation | Markdown on GitHub, with headings, lists and tables; code blocks for commands. |

## Known limitations

- Not tested with a real screen reader (VoiceOver, NVDA, JAWS).
- The README GIFs (Claude Code session, demo run) are animations without captions; their alt text summarises them, and the same steps are written out in the README and [docs/GUIDE.md](docs/GUIDE.md).
- Contrast of the README images is not measured.
- Some Markdown viewers render wide report tables with horizontal scrolling.

## Report a barrier

Open an [accessibility issue](https://github.com/talikbaku/curl2k6/issues/new?template=accessibility.yml) and say what you tried, your setup (assistive technology, browser, OS) and where it failed. If the form is hard to use, open a regular issue and write the same details in plain text; a report does not need to be polished. Accessibility bugs are treated like any other bug and get priority over new features.

Last reviewed: 2026-11-28.
