# Hand-off

*Stage 13, step 5. The opening of `handoff/handoff.html`: the page is built from this file and the four beside it by `node handoff/tools/page.mjs`. Readers: a new developer, the author a year from now, Claude in a new session.*

## The product {#product}

Brio is employee wellbeing that a small business can run without an HR team: the owner sees a team-level signal and never a named individual.

## Three links {#links}

- [The product, every screen you can click](https://sergiodesign4u-dot.github.io/brio/design/index.html)
- [The design system, every component with its states](https://sergiodesign4u-dot.github.io/brio/design/kit/overview.html)
- [The repository](https://github.com/sergiodesign4u-dot/brio)

## Where to start {#route}

Read in this order: the system guide `design/kit/why.html`, then Behaviour below, then the screen you are going to touch. Three questions come first, and each has its page.

- **How does it behave on a desktop?** `design/kit/responsive.html`: one layout that breathes, one breakpoint, components that answer to their place.
- **How does it move, and how fast?** `design/kit/motion.html`: the durations, the curves, and what each movement is for.
- **Why does every screen exist twice?** `wireframes/` is the grey prototype, a record of the process, frozen since the voice stage. It is not a source of truth. The product is `design/`.

| Folder | What is inside | Who reads it |
|---|---|---|
| `design/` | the product in colour: one file per screen and per state. The list is `design/overview.html` | everyone |
| `design/system/` | the code of the design system, imported whole through `design/system/index.css`. Its rules are in `design/system/CLAUDE.md` | whoever writes code |
| `design/kit/` | a page for every component and pattern, the foundations, the checks in `design/kit/tools/` | whoever builds a screen |
| `voice/` | how Brio speaks: `voice/docs/voice.md`; every string: `voice/docs/microcopy.md` | whoever writes a word |
| `ia/` | the map of the product, the flows, a specification for every node: `ia/structure.html` | whoever asks what a screen must do |
| `research/` | who the people are and what they need: `research/research.html` | whoever asks why |
| `docs/` | `docs/decisions.md`: what was decided, why, and what was rejected | whoever wants to change a decision |
| `handoff/` | this page and its sources | a newcomer |
| `wireframes/` | the grey prototype, frozen | nobody, except out of curiosity |

**To run it,** open the product link, or clone the repository and open `index.html` in a browser. There is no build and nothing to install. Only the checks need Node and a global Playwright. A push to the main branch publishes the site.

## What this package is, and is not {#border}

- **It is the whole product, assembled and clickable. It is not an application.** There is no data, no API and no router. Screens are static and show one invented company. The prototype remembers only the visit, in the `sessionStorage` of the tab: which state a person came from, so a tab or a way back leads there. Close the tab and it is gone.
- **A state is a file of its own,** named after the screen with the state at the end, not a switch inside the screen.
- **A few screens react through the panel beside them.** That script belongs to the prototype; Behaviour lists the places.
- **The stack is not chosen.** Nothing here depends on one. The system is plain CSS with custom properties, and can be lifted whole.
- **Where the application will live is not decided either.** This repository stays the reference for how it looks and behaves.

## Which theme is the main one {#theme}

Light. The dark theme is complete: every colour role has its pair, and every screen was checked in both. The product gives a person no switch for it; the switch in the panel belongs to the prototype. Shipping dark is a product decision, not a design task.

## Who decides {#owner}

The author of the project. Ask in [GitHub Issues](https://github.com/sergiodesign4u-dot/brio/issues).

While there is no answer: follow `docs/decisions.md`, then the flows, then the node. If none of them says it, take the choice that shows less about a person, write it down in the issue, and go on. Two kinds of question never go on without an answer: what is stored about an employee, and anything a lawyer has to confirm.

## Left out on purpose {#left-out}

`design/kit/docs/backlog.md` holds what is known and not done, each row with its reason and who closes it. A gap that is listed there is a decision, not an oversight.

- **States with no screen** are marked "no screen" in Behaviour. Build them by their node.
- **Terms of Service and a Cookie Policy are not written.** The Privacy Policy is a draft with no legal review.
- **Storage, backups, encryption, access and the lawful basis are not decided,** and the product stays silent about them.
- **A screen reader was never tried.** On a real iPhone only the home page was seen; twelve main screens passed in the iPhone simulator (D-53).
