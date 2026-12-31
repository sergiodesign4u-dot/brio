# Brio

Brio is employee wellbeing that a small business can run without an HR team: the owner sees a team-level signal and never a named individual.

- **The product, every screen you can click:** https://sergiodesign4u-dot.github.io/brio/design/index.html
- **The design system, every component with its states:** https://sergiodesign4u-dot.github.io/brio/design/kit/overview.html
- **The case study:** https://serhiidesign.com/work/brio.html. Its brief, with facts, copy and pictures, is [case/case.html](https://sergiodesign4u-dot.github.io/brio/case/case.html)
- **The repository:** https://github.com/sergiodesign4u-dot/brio

Taking the project over? Open **[the hand-off page](https://sergiodesign4u-dot.github.io/brio/handoff/handoff.html)** first. It says where to start, what this package is and is not, and who decides.

## Run it

Open the product link, or clone the repository and open `index.html` in a browser. There is no build and nothing to install. A push to `main` publishes the site through GitHub Pages.

This is a clickable product, not an application: no data, no API, no router. Every state is a file of its own.

## Find your way

**How it behaves.** Steps, states, errors and validation of every flow, with a source on each row, and the two questions nobody has answered yet: [handoff/docs/behaviour.md](handoff/docs/behaviour.md).

**What a screen is made of.** Screen to components to tokens to text, and the reverse list, which says what moves when a token changes: [handoff/docs/map.md](handoff/docs/map.md). It is generated, so do not edit it.

**The design system.** The code is [design/system/](design/system/), one import, with its rules in [design/system/CLAUDE.md](design/system/CLAUDE.md). To learn why it looks this way and how to grow it, start at [design/kit/why.html](https://sergiodesign4u-dot.github.io/brio/design/kit/why.html). Desktop and phone are on [Responsive](https://sergiodesign4u-dot.github.io/brio/design/kit/responsive.html), durations and curves on [Motion](https://sergiodesign4u-dot.github.io/brio/design/kit/motion.html).

**A new screen.** Start at [handoff/docs/one-shot.md](handoff/docs/one-shot.md): what to read, in what order, where the files are registered and what proves the work. The contract of the file itself is in [design/kit/docs/rollout.md](design/kit/docs/rollout.md). What a screen lacks enters the system first.

**Words.** How Brio speaks is in [voice/docs/voice.md](voice/docs/voice.md). Every string of the product is in [voice/docs/microcopy.md](voice/docs/microcopy.md), and that file owns them.

**What a screen must do.** Each has a node in [ia/docs/pages/](ia/docs/pages/). The map of them is the [Structure page](https://sergiodesign4u-dot.github.io/brio/ia/structure.html), the routes are in [ia/docs/flows.md](ia/docs/flows.md).

**Accessibility.** Each item with the way to check it, and the open debts: [handoff/docs/a11y.md](handoff/docs/a11y.md).

**Why it is so.** Decisions, reasons and rejected options are in [docs/decisions.md](docs/decisions.md). People and their needs start at [research/research.html](https://sergiodesign4u-dot.github.io/brio/research/research.html).

**What is not done, on purpose.** [design/kit/docs/backlog.md](design/kit/docs/backlog.md): each row has a reason and names who closes it.

**The grey twin of every screen.** `wireframes/` is a record of the process, frozen since stage 05. It is not a source of truth.

## Change it safely

The checks are in `design/kit/tools/` and `handoff/tools/`. They need Node and a global Playwright.

- **A change to the system:** `capture.mjs` before and after, then `diff.mjs`. Whatever moved and was not meant to is a defect.
- **A change to a screen:** `contract.mjs`, `errors.mjs`, `walks.mjs`, `sweep.mjs` and `motion.mjs`, then your own eyes at phone and desktop width.
- **After either:** `node handoff/tools/map.mjs`, `node handoff/tools/a11y.mjs contrast` (also `focus`, `zoom`, `structure`), then `node handoff/tools/page.mjs`.

The rules for Claude are in [CLAUDE.md](CLAUDE.md), for the Codex reviewer in [AGENTS.md](AGENTS.md).

## Status

**The new look, Horizon, is live (published on 23 December 2026).** The look and its reasons: `design/concept/redesign.html`, D-43 to D-59. The version before it is the tag `v1.0`.

- **Done:** the design system carries it, and all 152 pages stand on it. The user accepted all of them (D-49 to D-52). The audit of 29 December 2026 was repaired the same day (D-55): a way back leads to the state the person is in, and no coloured screen leads to the grey ones. Then the buttons of 8.4, 6.0 and 8.1 that answered nothing got their answers, and Growth got its way down (D-56, D-57). A screen with no sky lost its large empty gaps (D-57, D-58). The second audit, of 31 December 2026, was repaired the same day (D-59): what a person has done survives a reload, a log out and the button Back.
- **Next:** the First Test with live teams (section 8 of `research/docs/lean-ux-canvas.md`; the plan is accepted and kept out of this repository until the test ends; nothing has been run), a pass with a screen reader, the check-in and the dashboard on a real iPhone, and a lawyer for the texts (`handoff/docs/behaviour.md`, D-51).

*This table and the flags in `/_nav.js` are the only places that hold status. How each stage went is on its page.*

| Stage | Status | Page |
|---|---|---|
| Foundation Research | Done | [Research](https://sergiodesign4u-dot.github.io/brio/research/research.html) |
| User Research | Done | [Personas](https://sergiodesign4u-dot.github.io/brio/research/personas.html), [JTBD](https://sergiodesign4u-dot.github.io/brio/research/jtbd.html) |
| CJM | Done | [As-Is](https://sergiodesign4u-dot.github.io/brio/research/cjm-as-is.html), [To-Be](https://sergiodesign4u-dot.github.io/brio/research/cjm-to-be.html) |
| Information Architecture | Done | [Flows](https://sergiodesign4u-dot.github.io/brio/ia/flows.html), [Concept map](https://sergiodesign4u-dot.github.io/brio/ia/concept-map.html), [Sitemap](https://sergiodesign4u-dot.github.io/brio/ia/sitemap.html), [Structure](https://sergiodesign4u-dot.github.io/brio/ia/structure.html) |
| Wireframes | Done | [All screens](https://sergiodesign4u-dot.github.io/brio/wireframes/overview.html) |
| Voice | Done | [Voice](https://sergiodesign4u-dot.github.io/brio/voice/voice.html) |
| Concept | Done | [Directions](https://sergiodesign4u-dot.github.io/brio/design/concept/directions.html), [Concept](https://sergiodesign4u-dot.github.io/brio/design/concept/concept.html) |
| UI + Visual | Done | [Coloured screens](https://sergiodesign4u-dot.github.io/brio/design/overview.html), [First kit](https://sergiodesign4u-dot.github.io/brio/design/kit/kit.html) |
| Tokens + Components | Done | [The stand](https://sergiodesign4u-dot.github.io/brio/design/kit/overview.html), [Proof](https://sergiodesign4u-dot.github.io/brio/design/kit/pixel-proof.html) |
| Design System | Done | [Guide](https://sergiodesign4u-dot.github.io/brio/design/kit/why.html), [Patterns](https://sergiodesign4u-dot.github.io/brio/design/kit/patterns.html) |
| Responsive | Done | [Responsive](https://sergiodesign4u-dot.github.io/brio/design/kit/responsive.html) |
| Animation | Done | [Motion](https://sergiodesign4u-dot.github.io/brio/design/kit/motion.html) |
| Rollout | Done | [The product](https://sergiodesign4u-dot.github.io/brio/design/index.html), [Summary](https://sergiodesign4u-dot.github.io/brio/design/kit/pixel-proof.html#stage-12) |
| Handoff | Done | [Hand-off](https://sergiodesign4u-dot.github.io/brio/handoff/handoff.html) |

**Never checked:** a screen reader. On a real iPhone the user looked at the home page (24 December 2026); the other main screens were seen only in the iPhone simulator. The Privacy Policy is a draft with no legal review.

## Licence

© 2026 Serhii Shevchenko. All rights reserved. You are welcome to read this repository, run it on your computer and quote it with a link. Using it in a product, publishing it or showing it as your own work needs written permission: see [`LICENSE`](LICENSE).

The typefaces, the Solar icons, the Unsplash photographs and the research screenshots belong to their owners: see [`THIRD-PARTY-NOTICES.txt`](THIRD-PARTY-NOTICES.txt).
