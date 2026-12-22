# Brio

Employee wellbeing SaaS for small businesses with no HR team. Gives the person handed "people stuff" a guided way to run real wellbeing programs, and gives the owner honest proof it is working - at the team level only, never surveilling any individual.

**Start here:** https://sergiodesign4u-dot.github.io/brio/ - the project entry, with every stage and its status.

## Live pages

- **Foundation Research:** https://sergiodesign4u-dot.github.io/brio/research/research.html
- **Personas:** https://sergiodesign4u-dot.github.io/brio/research/personas.html
- **Jobs to Be Done:** https://sergiodesign4u-dot.github.io/brio/research/jtbd.html
- **CJM As-Is:** https://sergiodesign4u-dot.github.io/brio/research/cjm-as-is.html
- **CJM To-Be:** https://sergiodesign4u-dot.github.io/brio/research/cjm-to-be.html
- **IA Base Layer - Flows:** https://sergiodesign4u-dot.github.io/brio/ia/flows.html
- **IA Base Layer - Concept map:** https://sergiodesign4u-dot.github.io/brio/ia/concept-map.html
- **IA Detail Layer - Sitemap:** https://sergiodesign4u-dot.github.io/brio/ia/sitemap.html
- **IA Detail Layer - Structure:** https://sergiodesign4u-dot.github.io/brio/ia/structure.html
- **Wireframes - All screens:** https://sergiodesign4u-dot.github.io/brio/wireframes/overview.html
- **Wireframes - Product home:** https://sergiodesign4u-dot.github.io/brio/wireframes/index.html
- **Voice:** https://sergiodesign4u-dot.github.io/brio/voice/voice.html
- **Concept - Directions:** https://sergiodesign4u-dot.github.io/brio/design/concept/directions.html
- **Concept - The stand:** https://sergiodesign4u-dot.github.io/brio/design/concept/concept.html
- **Concept - The etalon in colour:** https://sergiodesign4u-dot.github.io/brio/design/dashboard.html
- **Concept - The check-in in colour:** https://sergiodesign4u-dot.github.io/brio/design/checkin-privacy.html
- **UI + Visual - Coloured screens:** https://sergiodesign4u-dot.github.io/brio/design/overview.html
- **UI + Visual - Component kit:** https://sergiodesign4u-dot.github.io/brio/design/kit/kit.html
- **UI + Visual - Product home in colour:** https://sergiodesign4u-dot.github.io/brio/design/index.html
- **Tokens + Components - The system stand:** https://sergiodesign4u-dot.github.io/brio/design/kit/overview.html
- **Design System - The system guide:** https://sergiodesign4u-dot.github.io/brio/design/kit/why.html
- **Design System - Patterns:** https://sergiodesign4u-dot.github.io/brio/design/kit/patterns.html
- **Design System - The test screen, Owner 7.0:** https://sergiodesign4u-dot.github.io/brio/design/share-owner.html
- **Responsive - Width, one layout that breathes:** https://sergiodesign4u-dot.github.io/brio/design/kit/responsive.html
- **Animation - Motion, three jobs:** https://sergiodesign4u-dot.github.io/brio/design/kit/motion.html

---

## Project Status

*This table and the `done` flags in `/_nav.js` are the only two places that hold status. `CLAUDE.md` holds no status at all.*

| Stage | Status |
|-------|--------|
| Foundation Research | Done (competitors, benchmark, Lean UX Canvas, AARRR, UX patterns, research synthesis, research.html) |
| User Research (Personas + JTBD) | Done (personas, jobs to be done, JTBD matrix, MVP core, personas.html, jtbd.html) |
| CJM (As-Is + To-Be) | Done (customer journey map As-Is + To-Be, emotional curve, backlog, cjm-as-is.html, cjm-to-be.html) |
| Information Architecture (Base + Detail) | Done (Base Layer: flows.html + concept-map.html. Detail Layer: sitemap.html + structure.html + all node specs in ia/docs/pages/ + ia/<node>.html) |
| Wireframes | Done. Grey clickable prototype of the whole product: overview.html (all-screens hub + coverage map), index.html (product home), 47 of 47 screens, 99 state pages, shared grey _wf.css. Every internal link resolves; greyscale and one-H1 clean; audited in wireframes/docs/critique.md. |
| Voice | Done. The rules by which Brio speaks, applied to all 99 screens. voice/docs/voice.md (tone, five principles, dictionary, forbidden, microcopy rules), voice/docs/microcopy.md (full text inventory with was/now), voice/voice.html. Only text changed, never markup. |
| Concept | Done. The visual language, proven on the screen rather than described in a table. Brand plate A and layout direction 02 chosen; root DESIGN-artifacts.md holds the brand with an origin on every value; design/concept/ carries the references, the attributes, the three layout directions and the concept stand; design/_theme.css was the single place a value lived at the time (it has since moved twice, to design/kit/kit.css and then to design/system/tokens.css); 15 coloured copies in design/ (4.0 Dashboard with six states, the employee check-in with eight screens) with zero structural drift from the grey originals. Critique in two instruments plus the mechanical detector, log in design/concept/docs/critique.md, summary on the stand. |
| UI + Visual | Done. The language became a kit. Root DESIGN.md (product tokens from real code, each with an origin), design/kit/ (inventory read from all 99 wireframes with levels and a control census, the flat kit, shell markup, showcase, critique log), design/visuals/ (Brio's own imagery, one grade, prompts recorded), design/overview.html with an honest coverage map. Critique in three instruments, contrast clean on every text node, 360 measured. **24 of 99 screens were in colour when the stage closed, 25 since stage 09 (7.0 Share with owner); the other 74 stay grey and wait for the roll-out at stage 12.** |
| Tokens + Components | Done. The kit became a system. design/system/ (tokens.css at two levels, 106 primitives and 23 colour roles, every role paired in a dark theme; base.css, layout.css, oneoff.css; index.css importing by level; 37 component files), design/kit/ (five foundation pages, a page per component with five blocks, the hub, docs/). The look did not change except in three named places, and every one of 554 measured differences across 24 screens and two viewports is attributed to one of them. Critique in two instruments plus the detector plus a contract checklist; contrast clean in both themes on 24 screens and 45 stand pages; a dry run over the still grey product put five holes in the backlog. |
| Design System | Done. The system became a product with its own users. design/system/patterns/ (eight patterns, each on three grey screens or more, seven with a file and the page header carried by base type), twelve usage rules each with its source and a Constraints block on every component it names, the patterns showcase and a page per pattern, design/kit/why.html (the system guide: why it looks this way, where the values came from, four doors, how to grow it, the backlog), the contribution rule in four places. The self-sufficiency test built the next real screen, 7.0 Share with owner, from the system alone; what it lacked went to the backlog first, and seven gaps were then closed in the system, one of them a new component (the Cannot line). Verified in four sets (Codex, a clean reader, the browser, impeccable audit) and a second pass; summary on design/kit/pixel-proof.html. |
| Responsive | Done. One layout that breathes instead of three versions. A census before the audit (21 width queries on four values in the system), an audit of all 47 nodes on the grey corpus (same 22, wider 25, new behaviour 0) and a register of all 51 components and patterns (33 adapt, 18 do not, each with its reason). One breakpoint, `--bp-shell-wide: 45rem`, named by what changes: the shell turns wide, with the app tabs in the header (form A, derived from the navigation model of 03a). Everything else is fluid (`clamp()` type and inset in rem) or answers to its place: the content column declares `container-type`, and seven rules measure it on three thresholds. Width queries in the system went from 21 to 4, all in the shell; `@media` in a screen file is forbidden in two places. At 360 the geometry moved on two pages only, both defects the work exposed and accepted by name; every wide change has its audit row. Proved by a width sweep from 320 to 1600 in both themes (0 overflow, one navigation carrier at every width) and by four critique sets with a second pass; design/kit/responsive.html, summary on design/kit/pixel-proof.html. |
| Animation | Done. Motion with a job, or none. A census first (one duration in the product, the disclosure chevron), then an inventory of 26 moments, each with one of three jobs: answer, link, status. Four durations, three curves and one distance as tokens; 13 of 38 components move, the other 25 stand still with a reason on each, and none of the eight patterns moves. Three states were built for it: Chip hover and focus, Copy field copied, Dialog open and closed. Less motion works through the tokens and is proved on 25 coloured screens and 59 stand pages: nothing in the product runs over 1ms and every state still arrives. At rest one element changed, the lower corners of the open disclosure. Motion in a screen file is forbidden, and `motion.md` names the moments of each of the 99 pages for stage 12. Verified in five sets with a second pass, which also found the solid button taking a grey border under the pointer; design/kit/motion.html, summary on design/kit/pixel-proof.html. |
| Rollout | Done. The whole product in colour: 99 of 99 pages, 47 of 47 screens, none drawn by hand. 74 pages were dressed in eight batches, each built from the system under one written contract (design/kit/docs/rollout.md) and accepted in a browser at 360 and 1280 in both themes. Five components entered (Requirements list, See row, Plan card, Question set, Toast), one left (Document switch): 42 now. A third control census over the whole product: no control without a form, no class nobody wears. Critique after every second batch, and a final one in four sets; summary on design/kit/pixel-proof.html. |
| Handoff | Not started |

### Where we stopped

*Updated 22 December 2026, at the close of stage 12. This block is the hand-over to the next session; the rules themselves live in `CLAUDE.md`.*

- **Last closed:** stage 12, Rollout. The product opens at [design/index.html](design/index.html), the coverage map is [design/overview.html](design/overview.html), the summary is on [design/kit/pixel-proof.html](design/kit/pixel-proof.html#stage-12), the source is `design/kit/docs/rollout.md`, the reasoning is D-35 to D-38 in `docs/decisions.md`.
- **Next:** stage 13, Handoff.
- **What stage 13 inherits, by name:**
  - **The questions of the subagents**, a table in `rollout.md`: what the documents of stages 08 to 11 did not answer. It is the draft of the onboarding gaps.
  - **States and documents that IA names and no grey screen has:** the reset request, invalid email, resend cooldown, plan change dialog, past due, a team with fewer than 5 people, an app 404, the US opt-out, and more in the same table; Terms and a Cookie Policy; where "Unsubscribe" and "Manage email frequency" of 9.2 lead.
  - **Facts the product needs and the repository does not have:** the lawful basis, the place of storage, the term of backups, encryption and access (1.1 is silent about them on purpose), whether the owner counts as a seat.
- **Not checked:** Safari, a real iPhone, a screen reader, the smoothness of the motion on a phone. The Privacy Policy and its Cookies section are drafts with no legal review.
- **Known and named, not fixed:** card icons are chosen by position, so a moved card changes its icon; product pictures are light in the dark theme, which no person can switch on in the product; the portfolio rail of the stand takes 220px from 900px, so container-driven blocks step back to one column between 900 and about 980px (the product has no rail).
- **How a change to the system is checked here:** `capture.mjs` before and after, then `diff.mjs`: anything that moved and is not named is a defect (D-26). `diff.mjs` skips a page whose number of elements changed and says so. Then `contract.mjs`, `sweep.mjs`, `motion.mjs`, `census.mjs`. All in `design/kit/tools/`; they need a global Playwright.
- **Read first in a new session:** `CLAUDE.md`, then `design/kit/why.html`, then `design/kit/docs/rollout.md`, then `design/kit/docs/backlog.md`.

---

## Concept, the visual language

Brio looks like a privacy product, not a wellness brand. That is the argument of stage 06, and every value traces back to it or it is not there.

- **Brand:** plate A of six, generated in two rounds. The palette is sampled from the pixels of the image, not from the captions printed on it, and where the two disagreed the pixel won. Six values: paper `#F7F8FC`, surface `#FFFFFF`, ink `#1D1D1D`, soft accent `#A4BEF3`, action `#346FEC`, muted `#5B6171`. One accent, and only for action.
- **Type:** Inter Tight for display, Inter for body, chosen against the character of the plate rather than copied from a name drawn on it.
- **Layout:** direction 02, the working desk, the composition the operator lives in weekly.
- **Where a value lives:** one file at a time, and the file has moved twice by `git mv` with the values untouched: `design/_theme.css` at stage 06, `design/kit/kit.css` at stage 07, and `design/system/tokens.css` since stage 08. `DESIGN-artifacts.md` is the written record of the brand, `DESIGN.md` of the product language, and the concept stand is the live one.
- **What is proven on a real screen:** the etalon 4.0 Dashboard with all six states, and the employee check-in with all eight, as coloured copies. `wireframes/` stays grey and untouched, and a normalised diff of every copy against its original reports zero structural drift.
- **What is not:** photography never reached a product screen, because adding an image means adding an element and a copy owns the visual layer alone. Attribute A5 is proven on the stand only, and the first product screen with a real photograph belongs to stage 07.

## Tokens and components, the system

The same look, a new architecture, and the honesty test of the stage is that the product did not change except where it was written down that it would.

- **Two levels of token, not three.** primitive says what the value is and where it came from; semantic says why the colour is here and which surface it paints. Colour goes through a role because a theme replaces colour; geometry is read from primitive directly because it has nothing to override.
- **Every role is paired.** 23 roles and 23 dark values, written in the same breath, and the pair is deliberately not a mirror: the focus ring takes a lighter blue in the dark, a recessed surface goes darker than its card in the light theme and lighter in the dark one.
- **One file per component, imported by level.** atoms, then molecules, then organisms, and the content grid last because it holds other organisms. Alphabetical order would load a composite above its own parts and the first context fix would be treated with `!important`.
- **A new component is five things:** css, a page, a registry row, an inventory row with the level, and an `@import` in the group of its own level.
- **Three named changes of look**, and nothing else: the boundary of a control raised from 1.5:1 to 3.19:1, the selected chip given a 3:1 boundary, and a program grid that finally lays out because `--size-progcard` had been referenced and never declared.
- **What the split surfaced:** a rule that only worked by accident of position in a flat file. `.wf-auth-proof .wf-ico` was dead under source order and would have come alive under level order.
- **What is open:** five classes that stand on two or more still grey screens and that the stage 07 inventory never recorded. They are in `design/kit/docs/backlog.md` with a reason each, and stage 12 starts with them.

## The design system, its guide

The system has users of its own: you tomorrow asking why a card is like this, the developer at handoff asking which variants exist, and Claude in a new session asking where something new goes. The guide for all three is [design/kit/why.html](design/kit/why.html).

- **Patterns from the grey product, proof on the coloured one.** A composition becomes a pattern on its third grey screen. Eight did; four candidates wait, two of them on three screens since the test and held until colour can prove them.
- **A pattern adds no class.** It selects the markup the screens already carry, so the 74 grey screens wear it unchanged when stage 12 colours them (D-24).
- **Twelve usage rules, each with its source:** a count over the grey corpus, a decision taken earlier, or a defect caught twice. They live on Architecture and, as Constraints, on the page of each component they name.
- **Anything new goes into the system first.** The test screen proved it: 7.0 was built with no style of its own, its gaps went to the backlog, and the fixes went into the system and reached the screen by themselves (D-26).
- **What is open:** 24 rows of `design/kit/docs/backlog.md` for stage 12, among them the Chip used as a label on nine grey screens and the section headings of 7.0.

## People

Primary persona is Priya, the operator handed "people stuff" with no HR training. Secondary is Marcus (owner, ROI judge, drives renewal); the end user is Yemi (employee, the participation engine). The MVP core is three jobs: run wellbeing without HR training, know if the team is struggling early, and feel competent as a people person. Full detail in research/docs/personas.md and research/docs/jtbd.md.

The CJM (As-Is + To-Be) maps Priya's journey end to end: the deepest As-Is low is distrust of anonymity in a small team (the trust gate), which the To-Be path closes with the privacy bundle - visible disclosure, minimum-N of 5, and no live response count. It refines the MVP into a traced backlog of 7 core plus 3 supporting features. Detail in research/docs/cjm-as-is.md and research/docs/cjm-to-be.md.

---

## How the repository is organised

- `/_nav.js` and `/_nav.css` - the single navigation registry and its look. Every page renders its sidebar from these; adding a page means one row in the registry.
- `/index.html` - the entry to the project.
- `CLAUDE.md` - the rules that must hold in the next session. No status, no history.
- `docs/decisions.md` - what we did, why this way, and what was rejected. Never loaded into a session.
- `AGENTS.md` - the entry for the Codex reviewer, so a second instrument knows the conscious decisions of this project.
- Each stage folder: `docs/` for markdown sources, the pages flat beside it, `screens/` where screenshots are needed.

## Key documents

- [Project rules](CLAUDE.md) - [Decisions](docs/decisions.md) - [Retrofit audit](docs/retrofit-audit.md)
- [Lean UX Canvas](research/docs/lean-ux-canvas.md) - [Research synthesis](research/docs/research.md) - [AARRR](research/docs/aarrr.md) - [Competitors](research/docs/competitors.md) - [Benchmark](research/docs/benchmark.md) - [UX Patterns](research/docs/ux-patterns.md)
- [Personas](research/docs/personas.md) - [Jobs to Be Done](research/docs/jtbd.md) - [CJM As-Is](research/docs/cjm-as-is.md) - [CJM To-Be](research/docs/cjm-to-be.md)
- [IA Sitemap](ia/docs/sitemap.md) - [IA User Flows](ia/docs/flows.md) - [Block bank by page type](ia/docs/blocks.md)
- [Wireframe conventions](wireframes/docs/conventions.md) - [Screen matrix](wireframes/docs/screens.md) - [Critique log](wireframes/docs/critique.md)
- [Voice](voice/docs/voice.md) - [Microcopy inventory](voice/docs/microcopy.md)
- [Concept references](design/concept/docs/references.md) - [Concept](design/concept/docs/concept.md)

Supporting history (superseded, kept for provenance): research/strategy.md, research/product-model.md, research/quality-check.md, research/live-research.md.
