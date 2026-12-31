# The rules of the system

*How the Brio design system is put together, and why each decision is the way it is. This file is the source of `design/kit/architecture.html`, which shows the same rules in a browser. Read it before adding anything.*

---

## Two ladders, and both of them use the word "level"

They are different ladders and confusing them is the most expensive mistake available here.

**The token ladder is about where a value comes from.** Two levels, not three.

| Level | What it holds | Example |
|---|---|---|
| **primitive** | raw values, no opinion about purpose | `--plum-900: #1B0A2E`, `--space-4: 1rem`, `--text-15: 0.9375rem` |
| **semantic** | roles: why this colour is here and what surface it paints | `--bg-action: var(--plum-900)` |

There is no component level as a layer. A component token is created point by point, only where a state lands on no existing role, and every one of them is argued for in writing. A blanket third level is not flexibility, it is a third set of names to rename through: changing the colour of a button would mean opening three files instead of one.

**Colour goes through a role. Geometry does not.** A theme and a rebrand replace colour, so colour needs somewhere to be replaced. A radius and a spacing step have nothing to override: they simply repeat. A component that reads a primitive colour is the hole the first theme finds.

**The component ladder is about what contains what**, and it is counted mechanically: level = 1 + the highest level of what the component contains.

| Level | Rule | Count in Brio |
|---|---|---|
| **atoms** | contain no other component of the kit | 17 |
| **molecules** | contain atoms | 12 |
| **organisms** | contain molecules, or are the frame a screen stands in | 11 |

Forty in all, counted from the `@import` lines of `index.css` on 29 December 2026.

**Three is the ceiling.** An organism may contain another organism (the content grid holds a list), and there is no fourth rung for it. Inside the organisms, the ones that contain no other organism load first and the content grid loads last.

**Levels are not purposes, and grouping by purpose is banned.** By purpose a button and a log in dialog are both "forms", and a purpose driven registry puts them side by side although one lives inside the other. Four things read the level column and would all break: the `@import` order in `index.css`, the build rounds, the groups in the stand panel, and the rounds of the roll-out at stage 12.

---

## Why the order of `@import` is not alphabetical

`@import` applies in the order written. Alphabetical order puts `dialog.css` before `field.css` and `card.css` before `metric.css`, which loads the composite above its own parts in the cascade. The first context fix then gets treated with `!important`, and a system carries that for years.

The order in `index.css` is tokens, base, layout, one-offs, then atoms, molecules, organisms. It is the level column of `docs/inventory.md`, in that order, and the two are the same order on purpose.

**This is not theoretical here.** Splitting the flat kit into files brought exactly this to the surface: `.wf-auth-proof .wf-ico` carried a width and a height that were dead in the flat file, because `.wf-ico.sm` had the same specificity and stood later. Under the level order the organism loads after the atom, the dead pair would have come alive, and the icon slot on the sign up panel would have silently shrunk from 40 to 20 pixels. The pair was removed rather than kept: a rule that only worked by accident of position is not a decision.

---

## Two folders, and what may not cross between them

| Folder | What is in it | Who loads it |
|---|---|---|
| `design/system/` | the code of the system: `tokens.css`, `base.css`, `layout.css`, `oneoff.css`, `index.css`, `components/*.css`, `patterns/*.css`, and three scripts: `sky.js`, `controls.js`, `home.js` with its libraries in `vendor/` | the product (`design/*.html`) and the stand |
| `design/kit/` | the showcase: foundation pages, a page per component, the hub, `_nav.js`, `_page.css`, `docs/` | a person in a browser |

`design/system/` can be lifted whole into another project: one `index.css` and the system travels. The stand does not go with it, because the stand exists only for working on the system.

**A stand style inside `design/system/`, or a product class inside `design/kit/_page.css`, is a defect.** So is an html page inside `design/system/`. The prototype's own furniture, the navigator strip and the roadmap rail, is in neither: it sits in `design/_proto.css` beside the screens that carry it, so that anyone taking the package does not get the prototype's furniture along with it.

**The stand loads the product css on purpose.** A page here shows a component with the same file the screen runs on, so the page and the screen cannot drift. That also means the product frame arrives with it. Where the frame fights the stand, the stand is fixed in `_page.css`, never in `base.css`. Bending the product so a document looks right is how a system starts documenting something that does not exist.

---

## Adding a component is five things, and four of them are easy to forget

1. `design/system/components/<name>.css`
2. `design/kit/<name>.html`, the page, with the five blocks
3. a row in `design/kit/_nav.js`, **in the group of its own level**
4. a row in `design/kit/docs/inventory.md`, **with the level**
5. `@import` in `design/system/index.css`, **in the group of its own level, never at the end of the file**

Points 3 to 5 matter most for a component added **after** the build: at the reconciliation of step 6, at a new screen, at the roll-out of stage 12. An `@import` appended to the end looks harmless, and that is exactly how the ladder falls apart.

**A component with no page and no registry row does not exist.** What is not shown is not there: every token is visible on a foundation page, every class of `base.css` on a foundation page, every component class on its own page. A token or a class that is on no page either gets a place or gets deleted.

---

## Where an edit goes

| What you are changing | Where it goes |
|---|---|
| a colour | the semantic role in `tokens.css`, and it reaches every screen by itself |
| a raw value: a step of spacing, a radius, a type step | the primitive in `tokens.css` |
| how a component looks | its file in `design/system/components/` |
| what a component is made of | its page in `design/kit/` and the screens it stands on |

**An edit made on one screen is a divergence, not a fix.** That is the whole reason the system exists.

---

## How the theme works

The theme lives in `tokens.css` and nowhere else. A role is declared twice at the same moment, in `:root` and in `[data-theme="dark"]`, and a component reads the role once and becomes dark by itself.

**A role without a pair does not exist, and a state token without a pair does not exist either.** In the second theme an unpaired focus ring simply disappears, keyboard navigation goes blind, and the only way to notice is to switch the theme, which is to say never.

**The pair is not a mirror.** Contrast is measured against the opposite ground, so the dark half takes a different step of the ramp rather than the same primitive:

- `--color-focus` takes a **lighter** step of the sun in the dark theme, `--sun-400` and not `--sun-600`.
- `--line-hover` has to move **away** from the resting control line, which means darker on light and lighter on dark.
- `--bg-recessed` is **darker** than its card in the light theme and **lighter** than its card in the dark one, because sinking a surface means moving it away from the ground, and the ground moved.
- `--bg-overlay` goes from an ink alpha to black, because an ink alpha over a dark page is invisible.

**If the theme ever forces an edit inside a component file, that is a hole, not a task.** It means the component reads a primitive directly or has a value written into it.

---

## How states work

**A state is a token, never a value written into a class.** No new hex and no new number appears in a component: `:hover` reads `--line-hover` or `--text-hover`, `:focus-visible` reads `--color-focus`, `:disabled` reads `--opacity-disabled`. Breaking that costs three times: the theme becomes forty edits instead of four lines, twenty components each grow a hover of their own, and stage 11 begins by collecting states before it can animate anything.

**`focus-visible`, never `focus`.** The ring is for the person moving by keyboard and is in the way of the person who just clicked.

**A state does not move the layout.** Hover and active change fill, ink and border colour. They do not shift the neighbours, do not change the size of the element, and do not add a border where there was none: a border appearing on hover pushes the neighbours by a pixel, and that is the interface twitching. One movement is allowed, the Button, which rises 2px by `transform` and so pushes nothing (Horizon). Disabled is muted with opacity rather than repainted by hand.

**Only an interactive component gets states.** A badge, a heading and a divider do not, and their pages say so in as many words. A hover on a badge is an invented role.

**This product has no hover fill.** Its hover language is a link that darkens its ink and a bordered control that darkens its line, so there is no `--bg-hover` in the system. Naming a fill role that nothing reads is the empty role trap.

---

## The holding pen

`design/system/oneoff.css` holds rules that belong to one screen, its states included. None of them is a component, because the entry rule of the kit is two screens, and they cannot live on the screen, because a screen carries no styles.

| Class | Where it stands | What it is |
|---|---|---|
| `.wf-saved` | 10.6 Submit error | the "answers saved" pill |
| `.wf-links` | 1.5 Segment landing | a row of links |
| `.wf-updated`, `.wf-toc`, `.wf-doc` | 1.6 Legal | the date, the contents, the text of a document |
| `.wf-showrow` | 2.4 Reset password | a label with Show beside it |
| `.ci-priv` | 5.2 Check-in setup and its error | the privacy card |
| `.pay-row`, `.price-total` | 7.2 Upgrade | the card fields and the total |
| `.wf-usebar` | 8.1 Plan, in its states | the bar of used seats |
| `.email-*` | 9.2 the digest and the invite email | the frame of an email |
| `.cookie-*` | 11.3 Cookie consent | the banner and its settings |
| `.fb-note` | 11.4 Toast | a note under a section title |

**Updated 31 December 2026.** Eleven classes no screen wore left the system (D-59), these three among them: `.wf-seepanel`, `.wf-pill`, `.wf-eta`.

The moment a second screen picks one of them up, it leaves the file and becomes a component with the full five. One is worth watching, because it carries the trust argument: `.wf-saved`.

**Updated at stage 12.** The still grey one-offs entered `oneoff.css` before their screens; five classes became components (Requirements list, See row, Plan card, Question set, Toast) and the rest were merged into what exists. The rename map is in git, `288c1f9:design/kit/docs/rollout.md`.


---

## Skies

*Added with Horizon, D-43.*

- The weather of a screen is `data-sky` on its stage. The colours are in `tokens.css`, the drawing is in `design/system/sky.js`, and a screen with a sky links that script.
- On a stage the ink roles are redefined for the weather, and the bar of the page follows its stage. A component on a stage needs no rule of its own.
- One stage at the top of a working page. The home page has four, because it tells a story.
- A sky is never the only sign of a state, and never stands behind a form, a table or a paragraph.
- A night sky that says nothing about the team stands where a page has no reading of the week: 6.0, 6.1, the owner's access and the invite sent (D-55).

## The three scripts

A screen links only the ones it needs, and stays whole without any of them.

| File | What it does | Who links it | Without it |
|---|---|---|---|
| `sky.js` | draws every sky: reads the weather from `data-sky`, the colours from `tokens.css`, the ridge from the numbers in the markup. On 0.0 it changes the weather with the step of the Story | every screen with a Sky | the css gradient of `sky.css` |
| `controls.js` | turns a switch: `aria-checked`, the look and the word beside it | the screens with a Status pill as a switch | the switch shows its state and does not turn |
| `home.js` | the motion of the home page, told by the scroll (D-54). It needs GSAP from `vendor/` and `sky.js` | 0.0 and nothing else | the page stands still and nothing is missing |

`design/_nav.js` is not one of them: it is the panel and the memory of the prototype.


## Contribution to the system

**Anything new appears first in `design/system/`, then on a screen, never the other way round.** A screen is assembled from the system and carries no style of its own, so whatever a screen needs and the system lacks is an order for the system, not an exception on the screen. Six kinds of new thing, six addresses:

| What is new | Where it goes, all of it, before any screen wears it |
|---|---|
| **A component** | `design/system/components/<name>.css`; a page `design/kit/<name>.html` with the five blocks (anatomy, variants, when to use it, the rule and the anti rule, states), every state in both themes; a row in `design/kit/_nav.js` **in the group of its own level**; a row in `design/kit/docs/inventory.md` **with the level**; an `@import` in `design/system/index.css` **in the group of its own level, never at the end of the file**. Missing any one of them, the component is not ready. The last two are named on purpose: once the system is built, appending a line at the end feels safe, and that is how the ladder of levels falls apart within a few months |
| **A usage rule** | a row in Usage rules below, with "where it comes from" filled: counted on the grey screens, decided above, or caught by a critique on two screens or more; plus a "Constraints" block on the page of every component it names, linking back to the row. A rule that lives in somebody's head or in a chat does not fire next time |
| **A composition** | on **three** coloured screens or more (counted on `design/`, which holds the whole product: D-40): a file in `design/system/patterns/`, a page in `design/kit/`, a row in the Patterns group of the registry, an `@import` in `index.css` **after every component**, a row in the inventory. The same five, one rung higher, and still no style of its own. On **two** screens it stays markup and is listed as a candidate on `patterns.html` |
| **A value** | `design/system/tokens.css` at its own level: a colour as a semantic role, a raw value as a primitive. A state token is declared in `:root` and in `[data-theme="dark"]` in the same edit |
| **Adaptation to width** | in the system, at the lowest place that can hold it, and never in a screen file: a fluid value is a primitive in `tokens.css` (a `clamp()` in rem); a component that answers to its place uses `@container`, measured on the container its placer declares (`.wf-content` in `base.css`), with the threshold listed in `responsive.md`; a composition adapts once, in its pattern file; `@media` stands only in the shell (`appbar.css`, `tabbar.css`, `auth.css`, `public-footer.css`) and carries `45rem`, the literal value of `--bp-shell-wide`, because a media query cannot read a variable. **No `@media` in a screen file, ever**: twenty screens with twenty queries is the inline style of stage 04 again. Checked by grep, not by eye: `@media` in `design/*.html` returns nothing. Stage 10, `responsive.md` |
| **A movement** | in the system, at the place that moves, and never in a screen file: a shared duration, curve or distance is a primitive in `tokens.css`; the movement of a component stands in its own css beside the state it answers; the movement of a composition stands in its pattern file. **No `transition`, `animation` or `@keyframes` in a screen file, ever.** It moves only between states that exist, reads `var()` and never a number, and names its properties one by one. A new duration is a decision of the user with a row in the inventory of `motion.md` |
| **Anything else on a screen** | forbidden. A screen in `design/` declares no styles of its own; a value written on a page is a second copy of that value, and drift starts there. The grey originals in `wireframes/` are frozen and keep the inline styles of the stage 04 contract; a coloured copy does not carry them across |

The component part is the five things above with its reasoning; the composition part is the rule of `patterns.html`; this section is the one place that holds them all together.

---

## Usage rules

*Stage 09, step 1. A pattern is what repeated on three screens or more; a usage rule is what never happened once although it could have. Both come from one pass over the 99 grey pages, because the whole product exists only there until stage 12, and counting the coloured sample would be an observation about 24 pages wearing the name of a rule.*

**Two classes, and neither is an anti rule.** The anti rule on a component page names a **replacement** ("not a badge, a tag"), and stays there. A **composition** rule says how many and next to what: the component is right, its number is wrong. A **context** rule says where it never appears: the component is right in itself and in number, the place is wrong. They are checked differently: composition by counting on the screen, context by the list of screens where the component must not be.

**Where each rule also stands.** Every component a rule names carries a short extract of it under "Constraints" on its own page, inside the rule and anti rule block, with a link back here. One author, two visible places.

| # | Rule | Class | Where it comes from | Components | Check at a glance |
|---|---|---|---|---|---|
| U1 | One `h1` per screen. | composition | Counter: 100 of 100 grey pages, never two. Decided above: the wireframe contract in `CLAUDE.md` and `wireframes/docs/conventions.md` line 27 | none, base type | count `h1`: exactly one |
| U2 | Outside the App bar and a Dialog, every `.wf-btn.solid` on a screen leads to the same place. A second action takes the outline `.wf-btn`. | composition | Decided above: "exactly one main action per screen" in the wireframe contract of `CLAUDE.md`, `conventions.md` lines 49 and 71. Counter: the literal "one solid per screen" fails on 15 pages, all of them repeats of one action (Pricing says "Start free" four times); by destination it holds on 98 of 99 pages. The one breach, `contact`, was closed at stage 12 (`history.md`) | Button, Action pair | list the targets of every solid button outside `.wf-appbar` and `.wf-dialog`: one target |
| U3 | One Dialog at a time, and at most one solid Button inside it. | composition | Counter: 7 grey screens carry a dialog, never two, never two solid buttons in one | Dialog, Button | count `.wf-dialog` and the solid buttons inside it: at most one each |
| U6 | One Outcome badge per screen. | composition | Counter: 8 grey screens, never two | Outcome badge | count `.wf-badge`: at most one |
| U7 | One Content grid per screen. | composition | Counter: on 33 grey screens, never two | Content grid | count `.wf-grid`: at most one |
| U8 | A Metric never carries a number on a screen of an open cycle. It reads "Cycle open" or "Waiting", and the score waits for the close. | context | Decided above: `docs/decisions.md` D-02 and the non-negotiables in `CLAUDE.md`, no live count in a small team. Counter: 4 open cycle screens, no digit in any Metric | Metric | on a screen of an open cycle, no digit inside `.wf-metric` |
| U10 | The Bottom tab bar and the App footer stand only in the operator shell. | context | Counter: on 49 of 49 operator pages, on none of the 50 others | Bottom tab bar, App footer | no `.wf-tabbar` or `.wf-appfoot` outside the operator shell |
| U11 | The Public footer stands only on public pages, and never on a screen that has the App footer. | context | Counter: 16 of 16 public pages, never beside the App footer | Public footer, App footer | `.wf-pubfoot` and `.wf-appfoot` never on one screen |

**Retired on 23 December 2026 with their components (D-48):** U4 State block, U5 Pulse card, U9 Media slot, U12 Hero, and the half of U7 about the Hero. The numbers are not used again.

**Considered and left out.** A maximum of one is a candidate, not a rule, and these two were judged coincidence:

- **No Metric on a public page.** Holds on the counter, but nothing above it was ever decided, so it would be the counter speaking alone.
- **Claims list, Proof disclosure, Split auth, one per screen.** Each stands on one or two screens. A maximum of one there means only that it has not repeated yet.

**How the count was taken.** Every grey page loaded in a browser with its shell rendered, every component counted per page, the dialog layer and the system pages included. The coloured sample was not used to count. `design/kit/docs/census.md` measures the forms of controls on the sample and cannot say how many of a thing stand on one screen, so it was not a cross check here; the per component totals in `inventory.md` were, and they agree for every component this section names.
