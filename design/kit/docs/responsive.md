# Responsive: census, width audit, the ladder and the registry (stage 10)

*The decision record of how Brio behaves with width. Stage 12 reads its own screen's row in the width audit instead of deciding it again; stage 13 reads the registry instead of guessing. Shown on [`design/kit/responsive.html`](../responsive.html). Values live in `design/system/tokens.css`; this file says where each one came from.*

*Updated 23 December 2026 (D-48): ten components and two patterns left the system (listed at the end of `inventory.md`). The rows about them below record their own time.*

**What the stage does not do.** Brio has been responsive since stage 04: every screen is a live mobile-first page. This stage does not add responsiveness, it names what exists, moves it into the system and puts it on tokens. There is no mobile, tablet and desktop version: there is one layout that breathes, with one named change of behaviour.

## The ladder of three ways

Read top down. Take the first way that works; a breakpoint is the last resort and needs a row in the audit saying why fluid could not do it.

| | Fluid | Container | Breakpoint |
|---|---|---|---|
| The question | Will the content stretch by itself? | Is the line too long? | Is the behaviour different? |
| Mechanism | `clamp()`, `%`, `repeat(auto-fit, minmax(var(--grid-col-min), 1fr))`, `flex-wrap`, `aspect-ratio` | `max-width` on `--container-page` or `--container-text`, `margin-inline: auto` | `@media` in the shell only, `@container` in a component |
| How many in the product | no limit | two containers | **one** breakpoint (two is the ceiling) |
| Proved by | drag the width, nothing breaks | the measure, counted in `ch` | the audit row that says why fluid could not |

**A media query asks about the SCREEN, a container query about the PLACE.** The shell measures the viewport. A component measures its container, and the `container-type` is declared by whoever PLACES the component (a pattern, or the page frame in `base.css`), never by the component itself: the place is not a property of the brick.

**No `@media` in a screen file, ever.** Adaptation lives in a token, a component, a pattern or the shell.

## Registry of breakpoints

`@media` is evaluated before the cascade of custom properties, so `@media (min-width: var(--bp-shell-wide))` never matches and raises no error. The query carries the number as a literal; the token is the registry it is checked against. No other number may appear in an `@media` of `design/system/`.

| Token | Value | What changes at it | Why exactly here | Audit rows | Replaces |
|---|---|---|---|---|---|
| `--bp-shell-wide` | `45rem` (720px at the default root) | The shell changes form: the four app tabs leave the bottom bar for the app bar, the public header shows its links | The auth form column is (width - 2 x 20px padding - 40px gap) / 2; below 45rem it drops under 20rem, the width the same form has on a 360px phone. Measured: the operator app bar in its wide form needs 466px, the public app bar 467px, so the header alone would allow a lower number. The shell follows the narrowest content that breaks and changes once, not twice | 2.0, 2.1 (split auth); every operator and public node (the shell) | 640, 720, 760 |

**One breakpoint, not two, said out loud.** The audit found no screen of "new behaviour" and one change of the shell. Every other width `@media` in the system (16 of the 21 at the census; the shell held the other 5, merged into 3 at step 3) moves to fluid or container at step 4. A second breakpoint would be a token nobody reads.

**Why rem.** A reader who raised the browser font to 20px sits at a "wide" window with a phone's amount of text per line. In rem the breakpoint moves with them: at a 20px root the shell turns wide at 900px, not 720.

**Rejected.** 768 and 1024, because they are devices and not content; 520, because everything that changed there (a badge size, a padding, a banner stacking) is a size or a place question, answered by `clamp()` and `@container`; 760 for the auth split alone, because a second number for the same kind of change (the shell) would make two shells.

**The token has a reader.** A media query cannot read `var()`, so no stylesheet reads `--bp-shell-wide`. `responsive.html` does: it reads the token, builds a query from its value and compares it with the shell's literal `45rem`, live, and says DISAGREE if the registry and the shell ever drift (critique C9).

## Containers and measure

| Token | Value | Holds | Origin |
|---|---|---|---|
| `--container-page` | 71.25rem (1140px) | the page column and the rows of the full bleed bars | renamed from `--size-content`, stage 07 |
| `--container-text` | 60ch | running text: `.wf-lead`, `.wf-body` | the page lead's 60ch since the stage 04 wireframe |
| `--size-narrow` | 30rem (480px) | the focused single column: check-in, auth, wizard | stage 06 layout direction 01 |
| `--size-auth` | 60rem (960px) | the split auth pair | stage 04 wireframe |
| `--size-dialog` | 27.5rem (440px) | the dialog panel | stage 04 wireframe |

The other measures in components today (18ch hero heading, 44ch pulse interpretation, 46ch state sentence, 54ch quote, 62ch hero lead) are reviewed at step 4: each either reads `--container-text` or is named as a short measure with its reason.

## Grid

`--grid-col-min: 15rem` and `--grid-gap: var(--space-4)`. The number of columns is not a token: a card grid reads `repeat(auto-fit, minmax(var(--grid-col-min), 1fr))` and counts its own columns.

## Container thresholds

Every `@container` threshold a component uses, with the place that declares `container-type` and the reason. A container threshold is local and does not become a token, but it is listed here, or the step 6 check cannot tell it from a device breakpoint.

**Containers declared.**

| Placer | Declared in | Since | Note |
|---|---|---|---|
| `.wf-content`, the content column of every screen | `base.css` | round 2 | `container-type: inline-size` with `width: 100%`. Inline-size containment drops the intrinsic width to zero, and in the `.wf-screen` flex column the column had been sized to fit its content, so the width had to become explicit |

**Thresholds.**

| Component | File | Query | Measured on | Why exactly here |
|---|---|---|---|---|
| Alert banner | `components/alert.css` | `@container (max-width: 30rem)` | `.wf-content` | At or under 480px of place the action beside the tag and the sentence is squeezed to a few words a line, so the sentence takes its own line and the action goes under it. 30rem is the content column of a 520px screen, the width the four media queries switched at, so a phone does not move |
| Content grid | `components/content-grid.css` | `@container (width > 42.5rem)`, mobile first | `.wf-content` | Under 680px of place the rail would be narrower than about 250px, (680 - 28) / 2.6, and a card in it wraps its number and its sentence. 42.5rem is the content column of a 720px screen, so without a scrollbar it turns where the media query at 720px did, in step with the shell |
| Hero | `components/hero.css` | `@container (width > 45rem)`, mobile first | `.wf-content` | At or under 720px of place the copy column would fall under the 18ch of the display heading, so the visual goes below the copy. 45rem is the content column of a 760px screen, where the media query switched |
| Four up row `.wf-grid4` | `layout.css` | `@container (width > 42.5rem)`, mobile first | `.wf-content` | The content grid's threshold, reused: four items need the width of a 720px screen; under it they stand two by two, never three and one |
| Contact split `.wf-contact` | `layout.css` | `@container (width > 42.5rem)`, mobile first | `.wf-content` | Same threshold: under 680px of place the aside would be narrower than about 270px, (680 - 28) / 2.4 |
| Feature section `.wf-grid3` | `patterns/feature-section.css` | `@container (width > 42.5rem)`, mobile first | `.wf-content` | Same threshold: three cards under about 215px each, (680 - 32) / 3, wrap their sentence to a word a line |
| Outcome head, the lead's gap | `patterns/outcome-head.css` | `@container (max-width: 30rem)` | `.wf-content` | The Alert banner's threshold, reused: the content column of a 520px screen, where the media query switched. Under it the gap to the action tightens from 20 to 12px |
| Plan card row `.wf-plans` (stage 12) | `components/plan.css` | `@container (width > 42.5rem)`, mobile first | `.wf-content` | Same threshold: three plans a row, one under it, never two and an orphan |
| Legal document `.wf-legal` (stage 12) | `layout.css` | `@container (width > 42.5rem)`, mobile first | `.wf-content` | Same threshold: a 220px contents column beside the text; sticky only inside the query |
| Dialog, the last row (stage 12, batch 4) | `components/dialog.css` | `@container (max-width: 18rem)` | `.wf-dialog` | "Keep running" and "End program" with their gap need 284px; under it they wrapped at two widths |

**Stage 12, no query needed.** `.wf-plans.two`, `.pay-row` and `.wf-copy` fit themselves with `auto-fit` and `flex-wrap`. The Dialog declares `container-type` for its last row only. Two measures joined: `--size-col` 35rem and `--size-col-lg` 45rem.

Three thresholds in all, 30rem, 42.5rem and 45rem, each tied to a screen width the product already switched at, so nothing moved on a screen without a scrollbar. Seven components and patterns read them.

**A classic scrollbar moves the switch, and that is accepted.** A container query measures the place, not the window. Where the browser draws a 15px scrollbar (Windows, or macOS set to always show scrollbars) the place is 15px narrower, so a switch made at a 720px window happens at about 736px. That is the intended behaviour, not a defect to check per screen: the block turns when its own room runs out. On a phone and on macOS with overlay scrollbars the switches are exactly the screen widths named above.

**The stand narrows the place above 900px; the product does not.** The coloured screens in `design/*.html` carry the portfolio's roadmap rail (`/_nav.css`): a top bar under 900px, a 220px rail from 900px that pushes the page. From 900px the place drops by 220px, so the blocks measured on it step back for a while: the content grid is one column from 900 to about 940px, the hero from 900 to about 980px, then two again (measured on 4.0 Dashboard: place 840 at 880px, 640 at 900px). The shell does not move, because it answers the window. This is the chrome of the presentation, not the product, and the product has no rail; it is recorded here so nobody fixes the components for it (critique C12).

**Added with Horizon:** Answer, three in a row over 35rem; Part of a page, heading beside its content over 42.5rem; Stage, the score and the meaning side by side over 60rem, the actions under them; the wide Program ground, land beside the words over 42.5rem. The word, a giant line and a lone number follow their place with `cqi`, and the word also follows the height of the window.

## The shell

The shell is the header, the carrier of top-level navigation and the page container. Its wide form is not drawn here; it follows from the navigation model of stage 03a (`ia/docs/sitemap.md`, "Global navigation"), which this stage reads and does not revise.

| Question | Answer from 03a | What it points to |
|---|---|---|
| How many top-level items? | Four job tabs (Dashboard, Programs, Team, Owner) and Settings as a corner utility: five at most | A horizontal row fits them: five short labels need 466px, measured at step 2 |
| Is there a second level that must stay visible? | No. Settings is one hub page whose section list mirrors nav (8.0), not a persistent side menu | No rail is needed to carry it |
| Does a screen claim side space for new behaviour? | No. The width audit found zero screens of new behaviour (Part B) | Nothing competes with the content column for the left edge |

**Form A, chosen by the user: the items move into the header.** Form B (a vertical rail) answers six or more items or a persistent second level, and Brio has neither; a rail would take width from the content grid for nothing. Form C (the shell never changes) would leave a desktop operator steering by a phone's bottom bar.

**What changes at `--bp-shell-wide` (45rem), and nothing else does:**

| Shell | Below 45rem | From 45rem | File |
|---|---|---|---|
| Operator | Brand and Settings in the app bar; the four tabs in the bottom tab bar | The four tabs in the app bar; the bottom tab bar is `display: none`, so it leaves the accessibility tree and the tab order too | `components/appbar.css`, `components/tabbar.css` |
| Public | Brand, Log in, Start free; every other link lives in the footer | Pricing, Security, Help join the header | `components/appbar.css` |
| Auth (split auth, 2.0) | A strip of sky over the form | The picture beside the form, over 42.5rem of place (Horizon) | `components/auth.css` |
| Owner, employee, wizard | No navigation by design (03a: "employee surface = no nav") | Unchanged: the content column grows to its container | none |
| Public footer (added at step 4, round 3) | Four link columns two by two | One row of four | `components/public-footer.css` |

**One carrier at any width, measured.** A sweep of 4.0 Dashboard and 6.0 Team from 320 to 1600px (40px steps, 10px around 720) counted the visible carriers by computed style: exactly one at every width, switching between 719 and 720. A Tab walk on 4.0 reaches the four tabs once: in the bottom bar at 719px, in the app bar at 720px and 1280px. The accessibility snapshot holds one "Programs" link at either side of the breakpoint.

**The queries are mobile first.** Every shell query is `@media (min-width: 45rem)`: the base rule is the phone, and the wide form is added. Until stage 10 they were `max-width` at 640, 720 and 760, desktop first and three numbers for one change.

**What moved, said out loud.** At 360px nothing moved (computed-style diff of the 25 coloured pages in both themes, 0 values). At 1280px nothing visible moved: the only changed value is the background of the hidden bottom tab bar, now declared on its base rule. Between 640 and 719px the public header no longer shows its three links (they are in the footer), and between 720 and 760px split auth now shows its proof panel; both follow from one number where there were three.

## Behaviour of components and patterns

Rounds go up the levels, atoms first, so a molecule never gets a threshold of its own where its atom already breathes. Each round opens with the full list of its level from Part C, one row per component, and closes with a number: N components, M adapt, K deliberately do not, M + K = N.

### Round 1: atoms

| Component | Stands on (grey pages / nodes) | Verdict, Part C | What was done |
|---|---|---|---|
| Button | 85 / 41 | does not adapt | Nothing. The width is set by whoever places it |
| Input | 32 / 17 | fluid | Already in place: `width: 100%`. Checked, untouched |
| Select | 2 / 1 | fluid | Already in place, as Input |
| Checkbox | 3 / 2 | does not adapt | Nothing. A control of fixed size |
| Radio option | 6 / 3 | does not adapt | Nothing. Fills its own row |
| Chip | 8 / 7 | does not adapt | Nothing. Wrapping belongs to `.wf-tags` |
| Status pill | 16 / 9 | does not adapt | Nothing. Inline |
| Outcome badge | 8 / 7 | fluid | **Changed.** Two `@media (max-width: 520px)` removed from `badge.css`: the size jump became the ramp of `--size-badge-box` and `--text-badge` (44 / 22px at 360 to 56 / 26px at 520); the margin rule was dead and went without a trace |
| Metric | 17 / 10 | does not adapt | Nothing. Grows only through the type scale |
| Spark | 10 / 7 | does not adapt | Nothing. Fixed height, bars in % |
| Skeleton | 9 / 9 | fluid | Already in place: widths in % |
| Icon slot | 6 / 6 | fluid | **Changed.** One `@media (max-width: 520px)` removed from `icon-slot.css`; the slot reads the same ramp, `--size-badge-box` |
| Media slot | 6 / 6 | fluid | Already in place: `width: 100%`, the photograph `object-fit: cover`. The `aspect-ratio` candidate named at step 1 is **rejected**: the min-heights 140 and 260px are a floor the photo fills, and a ratio would change the height at 360, which this stage may not move |
| Error text | 7 / 7 | does not adapt | Nothing. A line of text |
| Error code | 2 / 2 | does not adapt | Nothing. Grows through `--text-code`, converted at step 2 |
| Document switch | 1 / 1 | fluid | Already in place: `flex-wrap` |
| Cannot line | 1 / 1 | does not adapt | Nothing. A line of text |

**N = 17, M = 7, K = 10: 7 + 10 = 17.** Of the seven, two changed (Outcome badge, Icon slot) and five were already fluid. Queries in the system: 19 before the round, 16 after (three `max-width: 520px` gone). Container thresholds added: none; both changes are viewport questions (the phone holding its action above the fold), answered by a fluid token, not by a place.

### Round 2: molecules

| Component | Stands on (grey pages / nodes) | Verdict, Part C | What was done |
|---|---|---|---|
| Field | 30 / 16 | does not adapt | Nothing. A stack that takes its width from the place |
| Copy field | 11 / 5 | fluid | Already in place: `min-width: 0`, the field grows. Checked at 320 on 6.0 Team, holds |
| Card | 49 / 22 | does not adapt | Nothing. Fills its slot; the place decides the layout |
| Privacy strip | 42 / 26 | fluid | Text wraps, nothing else. The `@media (max-width: 520px)` in its file was **dead** (it stood above the base rule with the same selector, so the strip kept `--space-5` at every width; capture: 20px at 360 and 1280). Removed, not moved. The context rule `.wf-narrow > .wf-strip2` is not about width and stays |
| Alert banner | 3 / 2 | container | **Changed.** Four `@media (max-width: 520px)` became one `@container (max-width: 30rem)`; the place is `.wf-content`, declared in `base.css` this round |
| Pulse card | 9 / 6 | container | Already in place: the interpretation stops at 44ch. The number grows through `--text-read` |
| Program card | 9 / 3 | fluid | Already in place: stands in the auto-fill grid `.pg-grid`, the badge row wraps |
| List row | 19 / 13 | fluid | **Changed.** `flex-wrap: wrap` on the row and a floor of `min(8rem, 100%)` on the name, plus `overflow-wrap: break-word`. Closes the 320px overflow of 6.0 Team carried in from step 3, and a defect at 360 the census did not see (below) |
| Claims list | 2 / 2 | does not adapt | Nothing. A stack of rows |

**N = 9, M = 6, K = 3: 6 + 3 = 9.** Of the six, two changed (Alert banner, List row), one lost a dead rule (Privacy strip), three were already in place. Queries in the system: 16 before the round, 11 after (four `max-width: 520px` in the alert and one dead one in the strip gone); one `@container` added; one `container-type` declared.

**What moved on the screens, and which row predicted it.**

| Screen | Width | What changed | Predicted by |
|---|---|---|---|
| Every operator screen whose content column was narrower than its place: 6.0 Team, 6.0 Team manage, 5.0 Programs and its empty state, 7.0 Share with owner, 4.0 Dashboard loading, 1.3 Contact sent | 1280 | The column now takes the width it is given, 1045px in the capture, like 4.0 Dashboard always did. Before, the column was sized to its content: 6.0 Team manage stood 755px wide, 7.0 Share with owner 914px, 4.0 Dashboard loading 471px. The cards inside fill the grid | Part B, category "wider, grid" for 4.0, 5.0, 6.0, 7.0: the content grid fills the page column. The narrow columns were a side effect of the flex column, never a decision |
| The check-in screens, 2.0 Sign up and its error | 1280 | The column box widens, nothing inside moves: their content is centred in `.wf-narrow` or the split auth | No visible change |
| **4.0 Dashboard loading** | **360** | **The column is 313px like every other operator screen at 360, instead of 248px.** The skeletons stood 65px narrower than the dashboard that replaces them | **Not predicted: a defect at 360 found by this round.** The loading state jumped in width when the score arrived. Needs your decision, see the step report |
| **6.0 Team, the row "14 more team members"** | **360** | **The name keeps its line and the helper line goes under it.** Before, the name was squeezed to 2px and its four words were painted over the status pill | **Not predicted: a defect at 360 found by this round.** Visible in the grey original too. Needs your decision, see the step report |
| 4.0 Dashboard alert | 360, 1280 | Nothing: at 360 the place is 313px and the banner stacks as it did; at 1280 it is one row as it was. Between 521 and about 535px it now stacks where it used to be one row, because the place there is still under 30rem | The threshold row above |

### Round 3: organisms

| Component | Stands on (grey pages / nodes) | Verdict, Part C | What was done |
|---|---|---|---|
| List | 19 / 13 | does not adapt | Nothing. Takes its measure from the place |
| State block | 17 / 9 | container | Already in place: the sentence stops at 46ch |
| System block | 2 / 2 | does not adapt | Nothing. Standalone, centred |
| Proof disclosure | 4 / 4 | does not adapt | Nothing. A disclosure in a narrow column. The page count of step 1 corrected from 2 to 4 |
| Dialog | 7 / 7 | container | Already in place: `max-width: var(--size-dialog)` (27.5rem) and `width: 100%`. The plan grid inside it on 7.2 Upgrade is a grey screen and goes to round 4 with the other inline queries |
| Hero | 12 / 8 | container | **Changed.** `@media (max-width: 760px)` became `@container (width > 45rem)`, mobile first, measured on `.wf-content` |
| Split auth | 2 / 2 | breakpoint | Done at step 3: the auth shell, `@media (min-width: 45rem)` |
| App bar | 97 / 45 | breakpoint | Done at step 3: the shell |
| Bottom tab bar | 49 / 16 | breakpoint | Done at step 3: the shell |
| App footer | 49 / 16 | fluid | Already in place: `flex-wrap` |
| Public footer | 16 / 11 | breakpoint | **Changed, and the verdict with it.** Part C said fluid, auto-fit with `--grid-col-min`. On paper auto-fit passes through three columns and one orphan on the way from two to four, so the footer was read again: it runs full bleed under every public page, its width is the screen's, and it is part of the page frame. It now answers the shell query, `@media (min-width: 45rem)`: two by two under it, four from it. `max-width: 720px` gone |
| Content grid | 33 / 11 | container | **Changed.** `@media (max-width: 720px)` became `@container (width > 42.5rem)`, mobile first. Part C offered flex-wrap with a 1.6 : 1 basis first; it was not taken, because flex grows only the space left over the basis and the columns would no longer be 1.6 : 1 at 1280. The fallback, the container, was taken |

**N = 12, M = 9, K = 3: 9 + 3 = 12.** Of the nine, three changed this round (Hero, Public footer, Content grid), three at step 3 (Split auth, App bar, Bottom tab bar), three were already in place (State block, Dialog, App footer). Queries in the system: 11 before the round, 9 after: two `max-width` gone into containers, one moved onto the shell number. `@container` in the system: 3.

**What the capture measured.** 360 and 1280, both themes, 25 pages: 0 differing values against round 2. The changes live between: with a classic 15px scrollbar the content grid now turns between 735 and 740px (was 721) and the hero between 775 and 780px (was 761), because the place is the column, not the window; the public footer turns at 720px (was 721). On a phone and on a Mac with overlay scrollbars the numbers are the old ones. Swept at 5px steps from 700 to 790 on 4.0 Dashboard and 0.0 Home.

**The stand.** The kit scenes of the Content grid and the Hero now declare `container-type` (`.kit-cq` in `_page.css`), so they answer as they do inside a screen; without it a container query never matches and the grid would always show one column there.

**Carried in from the step 3 sweep.** At 320px, 6.0 Team overflows by 27px (page `scrollWidth` 332 against 305): the content grid's single column takes the min-content width of a member row, 301px, wider than the 273px available. Nothing in the shell causes it, and 320 is under the 360px base, so it is a component question for this step (the list row has to wrap its email and status), named here so the sweep at step 6 can check it closed.

### Round 4: layout helpers and patterns

The last level, and the content column itself.

**The content column.** `.wf-content` had the last viewport jump outside the shell: its inset, 28 / 20 / 40px, and 16 / 16 / 28 under `@media (max-width: 520px)` in `base.css`. It became three fluid primitives, `--space-page-top`, `--space-page-x` and `--space-page-bottom`, over the same 360 to 520 band; both ends are the old values (`tokens-audit.md`, round 4). With the inset at 20px from 520, the 30rem threshold of the Alert banner and the Outcome head is exactly the content column of a 520px screen.

**Layout helpers.**

| Helper | Verdict, Part C | What was done |
|---|---|---|
| `.wf-grid4` | fluid, auto-fit | **Changed, as a container.** `@media (max-width: 720px)` became `@container (width > 42.5rem)`, mobile first, two by two at the base. auto-fit was not taken: with four items and `--grid-col-min` it stands three and one orphan from 752 to 1007px of place |
| `.wf-contact` | fluid, flex-wrap | **Changed, as a container.** `@media (max-width: 720px)` became `@container (width > 42.5rem)`, the form first at the base. flex-wrap was not taken for the content grid's reason: the columns would no longer be 1.4 : 1 |
| `.wf-tags` | fluid | Already in place: `flex-wrap` |
| `.pg-facets` | fluid | Already in place: `flex-wrap` |
| `.pg-grid` | fluid | Already in place: `auto-fill` with `--grid-col-min` since step 2 |

**Patterns.**

| Pattern | Verdict, Part C | What was done |
|---|---|---|
| Page header | container | Already in place: the lead keeps 60ch and the H1 ramps with the scale. No breakpoint was needed, so `patterns/page-header.css` does not return (D-27 holds) |
| Action pair | fluid | Already in place: `flex-wrap` |
| Outcome head | fluid, a clamp | **Changed, as a container.** `@media (max-width: 520px)` became `@container (max-width: 30rem)`. Part C read it as padding; it is the lead's gap to the action, 20 to 12px. A ramp would need a fourth fluid primitive for one reader, and one usage is not yet a role (system rule 1); the container query reuses the Alert banner's threshold and adds no value |
| Read card | does not adapt | Nothing. It stands in the rail, the content grid decides |
| Privacy card | does not adapt | Nothing. Same |
| Form stack | container | Already in place: the narrow column, 30rem |
| Closing CTA | container, add `--container-text` | **Changed, and a defect found.** The measure arrived at step 2 through `.wf-body`. A measured block in a centred band stays on the left, so on 0.0 Home and 1.3 Contact at 1280 the sentence was centred 219px to the left of its heading and button (its 568px box sat on the left edge of a 1005px band), unseen since step 2. The pattern now centres it, `margin-inline: auto`. Found by a check of every centred measured block on 25 pages at 360 and 1280; it was the only one |
| Feature section | fluid, auto-fit | **Changed, as a container.** `@media (max-width: 720px)` became `@container (width > 42.5rem)`, one card a row at the base. auto-fit was not taken: three cards stand two and one orphan from 496 to 751px of place |

**N = 13, M = 11, K = 2: 11 + 2 = 13.** Helpers 5 of 5 adapt, patterns 6 of 8. Of the eleven, six changed this round (`.wf-grid4`, `.wf-contact`, Outcome head, Closing CTA, Feature section, and the content column's inset outside the count), five were already in place.

**The whole system after four rounds.** 51 rows of Part C: 33 adapt, 18 do not, 33 + 18 = 51; the same split Part C estimated, with two verdicts changed on the way (Public footer from fluid to the shell query, and four auto-fit or flex-wrap verdicts taken as containers instead, each with its reason above). Width queries in the system: 21 before the stage, 4 now, all `@media (min-width: 45rem)` in the shell (`appbar.css`, `tabbar.css`, `auth.css`, `public-footer.css`). Container queries: 7, on three thresholds.

**What the capture measured.** 360 and 1280, both themes, 25 pages: 0 differing values against round 3 before the Closing CTA fix. The fix then moves one element on two pages at 1280, the sentence of the closing band on `index` and `contact`, and nothing at 360. Between the ends: the inset at 440 is 22 / 18 / 34 (was 16 / 16 / 28); the grids switch at 720px on a screen without a scrollbar, as before.

**Screens carry no width of their own.** 0 `@media` in the 25 coloured screens (`design/overview.html` has one: it is the stand's hub, not a screen). Seven grey screens still carry their own query in an inline style. They are coloured at stage 12, and their width behaviour already has a home in the system, so the copy drops the query instead of carrying it:

| Grey screen | Its own query today | Where the behaviour lives in the system |
|---|---|---|
| 1.0 Pricing | `.wf-plans`, three plans, one column under 720px | Not the Feature section: its file selects `.wf-grid3` only and adds no class. The plans become the plan card component of the holding pen (`architecture.md`; `inventory.md` lists `.wf-plans` as a one-off until then), born in `components/` at stage 12, and its row turns on the existing 42.5rem threshold: three in a place over it, one at or under it. Backlog R4 |
| 1.1 Security and privacy | `.wf-flow`, three steps, one column under 720px | Same |
| 1.2 About | `.wf-team`, four people, two by two under 720px | `.wf-grid4`, `layout.css` |
| 1.3 Contact | `.wf-contact`, under 720px | Already the system's `.wf-contact`; the grey copy's own query is dropped |
| 1.6 Legal | `.wf-legal`, a 220px contents column and the text, one column under 720px; the contents sticky from 721px | The content grid's threshold, 42.5rem; the sticky contents only inside that query. A new layout helper at stage 12, born in `layout.css` first |
| 7.1 Invite owner, 7.2 Upgrade | `.plan-grid`, two plans, one column under 460px, inside a Dialog | The Dialog declares `container-type` and the grid turns on a container threshold measured on the coloured copy, so that it reproduces the 460px switch on a screen without a scrollbar. Backlog R2 |

## New behaviour

**The product needs no new behaviour at width.** Step 5 ran in its short form: the audit gave 0 of 47 nodes the verdict "new behaviour", and a wide screen gives every task more room, never a second surface. That is an answer, not a failure.

What was considered, against the split-view threshold (two "list + detail" pairs with a job, or one pair of the main flow), and why it did not pass:

| Candidate | Why it did not pass |
|---|---|
| 5.0 Program library + 5.1 Program | The only pair with a job (J6), but it is not in Flow 1: the main flow goes through 3.1, where Brio chooses the program. J6 reads "tell me what to run", not "let me compare", and `cjm-as-is.md` has no barrier about comparing programs. 5.1 is also a long page with its own SEO block, which does not read beside a list |
| 8.0 Settings + 8.1 to 8.4 | A utility in the corner in `sitemap.md`, not a tab with a job |
| 4.0 Dashboard + 4.1 Team pulse detail | 4.1 is the detailed view of the same read, not the detail of a list |
| 6.0 Team + 6.1 Resend or manage invite | 6.1 is a short dialog, not a screen |

So: no split view, no "nothing selected" state, no new microcopy, no new surface and no new role. A wide screen is the same layout breathing, with the one shell change at `--bp-shell-wide`.

---

# Critique (step 6)

Four instruments, each set taken in full before any merge: the width sweep (Playwright, Claude), Codex read-only on the files, a reader with a clean context who answered the stage 12 question from the artefacts alone, and `/impeccable audit` (its detector on six screens plus a touch-target and text-scaling pass). Every row was verified in the file or the browser before it entered this table. The user set the priorities; the Status column says what happened to each row, with the reason on every withdrawn one.

**What the instruments found clean.**
- **The sweep.** 25 coloured screens at 59 widths from 320 to 1600 (40px steps, 10px from 440 to 600 and from 640 to 800, plus 719 and 721), light at every width and dark at nine:
  - the measured width equals the intended one at every step (the scrollbar hidden in the frame, so 360 is 360);
  - 0 horizontal overflow;
  - 0 element past the right edge;
  - 0 clipped text;
  - exactly one navigation carrier at every width on every operator page.
- **Stand pages.** 58 pages, the same widths: 0 overflow, except row C4.
- **Codex.** No `@media` in a screen file. Every width `@media` is `min-width: 45rem` in a shell file. The three container thresholds are all listed. No font switched inside a query. Every `clamp()` carries a rem term. Every other width token has a reader. No em dash.
- **wireframes/.** 0 changed files (`git status`, checked by Claude because the Codex sandbox could not run git).

| # | Class | Finding | Who found it | Verified | Status |
|---|---|---|---|---|---|
| C1 | Line across the monitor | The recommended program card on 5.0 runs full width, and its description is one line of about 100ch from about 1200px (program-library, -empty) | sweep | yes, screenshot at 1360 | fixed: `.desc` takes `--container-text` in `program-card.css` |
| C2 | Line across the monitor | `.wf-micro` under the actions on 7.0 runs about 90ch in a full width card, while the body above it stops at 60ch | sweep | yes, screenshot at 1360 | fixed: `.wf-micro` takes `--container-text` in `base.css`. The centred-measure check, rerun at 360, 760, 1280 and 1600, then caught the same defect as the closing band on 1.3 Contact: a centred micro after a block button sat 39px left of its axis at 1280. Fixed where the micro is centred, `margin-inline: auto` in `button.css` (after `.wf-btn.block`) and in `patterns/form-stack.css` (after a form); the check is clean |
| C3 | Line across the monitor | The testimonial quote on 0.0 measured 69ch at 1080 | sweep | no: the rule is `max-width: 54ch` in `oneoff.css`; the probe measured the zero of another face | withdrawn at verification, method error of the probe |
| C4 | Breaks between points | `kit.html`, the stage 07 smoke test, overflows by 20px at 320 (`.k-demo`) | sweep | yes | fixed: the two grids of the page take `minmax(min(230px, 100%), 1fr)` and `minmax(min(320px, 100%), 1fr)` |
| C5 | Stale width in a document | `inventory.md` row 32: Split auth "The panel disappears under 760px" | Codex | yes, the code is `@media (min-width: 45rem)` | fixed |
| C6 | Stale width in a document | `inventory.md` row 37: Content grid "single column under 720px" | Codex | yes, the code is `@container (width > 42.5rem)` | fixed |
| C7 | Stale width in a document | `inventory.md` row 8: Outcome badge "a smaller step under 520"; `icon-slot.html`: "Under 520px it takes the same smaller step" | Claude | yes, both are one ramp since round 1 | fixed, both |
| C8 | Stale width in a document | `kit.html` table: Content grid "single column under 720px" | Claude | yes, but the page is the stage 07 smoke test, a record of that stage | left as the record of stage 07, by the user's decision |
| C9 | Token without a reader | `--bp-shell-wide` is read by no `var()` | Codex | true, and by design: a media query cannot read a variable, so the token is the registry the literal is checked against | fixed: `responsive.html` now reads the token, builds a query from it and checks that it agrees with the shell's literal; the page says so live, and says DISAGREE if the two ever drift |
| C10 | Understood wrong | The map of grey screens sends 1.0 Pricing's `.wf-plans` to `patterns/feature-section.css`, which selects only `.wf-grid3` and adds no class; `inventory.md` calls `.wf-plans` a one-off and `architecture.md` (the holding pen) a future plan card component | reader | yes, three files disagree | fixed: the map row points to the plan card of the holding pen; backlog R4 |
| C11 | Could not understand | 1.0 Pricing lays out the icon beside the privacy strip and some spacing by inline `style`; nothing says what replaces it | reader | yes; not a width question, a stage 12 gap (`inventory.md` lists the pair as a two-screen candidate that stays markup) | to stage 12: backlog R5 |
| C12 | Breaks between points (stand) | On the coloured stand the 220px roadmap rail appears at 900px and takes its width from the screen: the place drops from 840 to 640, so the content grid steps back to one column from 900 to about 940px and the hero from 900 to about 980px, then two again. The product has no rail and is not affected. The reader asked exactly this | reader, then the sweep | yes, measured on 4.0 at 880 / 900 / 920 / 1280 | documented as stand chrome in Container thresholds, by the user's decision |
| C13 | Could not understand | Is the shift of container thresholds under a classic 15px scrollbar (720 to about 736px) accepted, or to be checked per screen? | reader | yes, said nowhere | fixed: one paragraph in Container thresholds |
| C14 | Touch target | Under the project's 44px: the filter chips on 5.0 are 23px tall (under the 24px of WCAG 2.5.8 AA too); row links Manage, Resend and Read 36px; the compact Start free in the public header 33px; footer links 22px; a `.wf-micro` link on 4.0 20px | impeccable | yes, measured at 360 | chip fixed: a pressable chip gets a hit area of `--size-touch` (44px) by a transparent layer, no visual change (probed: 10px above and below the chip now hit it; where chips wrap, the band between two rows goes to the lower chip). The other targets to backlog R6 |
| C15 | Text scaling | With the text alone at 200% (root 32px), at 360 eight screens overflow: the app bar row, the program card, the 7.0 section, the compact button, the check-in step | impeccable | partly: the probe enlarges the root, which media queries do not follow; at 360 that does not matter, so those rows stand. A real browser font setting was not tested | verified with the browser font set to 32px (Chrome, `Page.setFontSizes`), which the media queries follow: at 720 and 1280 the shell stays narrow, at 1600 it turns wide, 0 overflow at all three on 13 screens. At 360 eleven screens overflow by 18 to 167px, but 360px with doubled text is a 180px layout at default text, under the 320px that WCAG 1.4.10 asks to reflow. Recorded, not fixed |
| C16 | Outside the product | 9 to 10px labels and 2.1:1 contrast in the prototype strip (`_proto.css`, `/_nav.css`) | impeccable | yes; stand chrome, not product | withdrawn at verification: not a screen of the product, not this stage |
| C17 | Outside the stage | A kicker above the heading on 4.0, 5.0 and 6.0 | impeccable | yes | withdrawn at verification: the Page header pattern, decided at stage 09 |
| C18 | Outside the stage | A card inside a card on 4.0; a straggler word on 2.0 and 10.0 | impeccable | yes | withdrawn at verification: not width; to stage 12 polish if wanted |
| C19 | Stale value in a record | Second Codex pass, over the files the fixes touched: `DESIGN.md` Responsive named `.wf-lead` 62ch; `.wf-lead` reads `--container-text` (60ch), 62ch is the hero lead in `hero.css` | Codex | yes | fixed: the record now says the hero lead. Everything else in the pass came back clean: only the shell holds `@media`, every `@container` has its container and its row, no `var()` in a query, no font in a query, every screenshot exists |

# Contract check (step 6)

The third instrument: every line of "Done when" in the stage pack, answered. Kept apart from the critique table, because a step that never happened leaves no defect in any file.

| Line of the contract | Answer | Where it is shown |
|---|---|---|
| The census before the audit, the main number named | done | Part A at step 1; 4 width values in 21 system queries (10 across the project) before, 1 value in 4 queries after |
| The audit covers the whole product, one category per screen, new behaviour traced to a job | done | Part B: 47 nodes on the 99 grey pages, same 22, wider 25, new 0 |
| Two breakpoints or one, in rem, origin named by an audit row | done | one, `--bp-shell-wide: 45rem`, rows 2.0, 2.1 and the operator nodes; D-28 |
| Column count is not a token | done | `auto-fill` with `--grid-col-min` on `.pg-grid`; the fixed rows of three and four are container rules, not tokens |
| One layout, intended at 412, 900 and 1440 | done | screenshots at 412 and 1440; 900 on the stand carries the rail step, named (C12) |
| No device names | done | Codex: none in tokens, classes or files |
| Type fluid by `clamp()` with a rem term, no font in a query, 360 equal to stage 08 | done | step 2, `tokens-audit.md`, `typography.html` rebuilt; Codex clean |
| Zoom and font size to 200% scale the text | done | no bare vw, no px font; checked with the browser font at 32px (C15) |
| No adaptive px left | done | breakpoint, containers, measure, spacing and inset in rem or ch; px only for icon-derived insets and hairlines |
| Width tokens have no theme pair, said out loud | done | `tokens.css` comment and `responsive.md` Containers and measure |
| The registry works as an instrument, no var() in a query | done | every width `@media` is `min-width: 45rem`; the page now reads the token and checks it (C9) |
| Every container threshold listed, every `@container` has a container above it, checked in the browser | done | Container thresholds, 7 rules on 3 thresholds; each checked at its switch in rounds 2 to 4 |
| No `@media`, `@container` or inline width in `design/*.html` | done | grep: 0 on the 25 screens (the hub `overview.html` is not a screen) |
| Shell form derived from 03a, the model not reopened | done | three answers in The shell; form A chosen by the user; D-29 |
| One navigation carrier at every width, by computed style and Tab | done | step 3 and the step 6 sweep, 1750 frames |
| Patterns adapt in their own files | done | Feature section and Outcome head by container, Closing CTA centred; none in a screen |
| Asymmetric pixel check, both halves closed | done | 360: geometry moved on 2 pages, both accepted exceptions; 1280: 19 pages, each with its row; the shown pairs stand on `pixel-proof.html`, the full set is in the git history up to commit `6cb3cb4` |
| Width sweep 320 to 1600, gulfs named and closed, no horizontal scroll | done | 59 widths; gulfs: 6.0 at 320 (closed), `kit.html` at 320 (closed), the stand rail at 900 (named) |
| Measure holds, in ch | done | after the critique no running text over the measure at 1200 and above |
| `responsive.html` built, in the stand panel after Geometry, registered, all sections filled | done | eleven sections with Critique; `done:true` on the Responsive child since step 2 |
| Behaviour at width only on components that adapt | done | written on the pages of components and patterns that adapt and changed; of the 18 that do not adapt, only the Chip carries it, because its hit area changed at step 6 |
| Width column on every inventory row, every "does not adapt" with a reason | done | 38 components and 8 patterns, in `inventory.md` and on `overview.html` |
| Part C covers the whole inventory, with an estimate per level | done | 51 rows, five levels |
| Roll-call before every round, N = M + K | done | 17 = 7 + 10, 9 = 6 + 3, 12 = 9 + 3, 13 = 11 + 2 |
| Idle control on both sides | done | no width token without a reader (C9 closed), no audit row without code or reason, no component without a verdict |
| Wide width checked in the dark theme | done | sweep in dark at nine widths; no surface exists only on a wide screen |
| The rule for stage 12 in two places | done | `architecture.md` Contribution to the system plus `architecture.html`, `design/system/CLAUDE.md` rule 7 (10 lines) |
| Split view does not cancel a screen | skipped on purpose | no split view: step 5 in its short form, D-30 |
| Critique in two instruments, verified, second pass after the fixes | done | sweep, Codex, reader, impeccable; second sweep and a second Codex pass over the touched files |
| Stage 10 section on `pixel-proof.html` | done | pairs at 360 and wide, sweep frames, critique by class, numbers |
| No roll-out: no new screens, `design/_nav.js` unchanged | done | git: `design/_nav.js` untouched, 25 coloured pages as before |
| `wireframes/` unchanged | done | git status: 0 files |
| Closing ritual, README status, `wip` left on the group | waiting | after the user's go-ahead |

# The census and the audit (step 1)

*Taken on 15 December 2026 before any change. The census describes the system as it stood at the end of stage 09; names such as `--size-content` and `--size-progcard` are what the code said then.*

## Part A. Census: what adapts today

We look for the sign, not an assessment: `@media`, `@container`, `clamp(`, `minmax(`, `auto-fit/fill`, `flex-wrap`, `aspect-ratio`, vw and % in sizes, `max-width`, `min-width`, `margin-inline`, `ch`. The four corpora are counted separately.

### A1. How many signs in each corpus

| Corpus | Breakpoint (@media) | @container | Fluid | Container | Fate |
|---|---|---|---|---|---|
| **design/system/** (home) | 22 (21 by width + 1 reduced-motion) | 0 | 45 | 23 | Stays and is reworked here |
| **design/*.html** (foreign place) | 0 on screens | 0 | 0 | 0 | Nothing to move. All signs of the corpus fall on `overview.html` (a hub, not a screen) and `_proto.css` (prototype wrapper: 700, 900) |
| **design/kit/** + `_page.css` (stand) | 5 (520, 900) | 0 | 43 | 80 | Stays in the stand, does not enter the product rules |
| **wireframes/** (frozen) | 20 (460, 640, 720, 721, 760, 860, 900, 1000) | 0 | 83 | 60 | We do not touch it. Evidence, carried over to stage 12 |
| `/_nav.css` (roadmap) | 1 (900) | 0 | 2 | 0 | Portfolio wrapper, not the product |

### A2. Every @media of the system: what it does and where it goes

| File:line | Threshold | What it does | Mechanism today | Where it should live | Fate (moved / stays) |
|---|---|---|---|---|---|
| components/appbar.css:55 | max 720 | Hides the tabs in the operator header | breakpoint | Shell, @media | Done at step 3: `min-width: 45rem`, mobile first |
| components/tabbar.css:22 | max 720 | Shows the bottom tab bar | breakpoint | Shell, @media | Done at step 3: `min-width: 45rem`, mobile first |
| components/appbar.css:90 | max 640 | Hides the links of the public header | breakpoint | Shell, @media | Done at step 3: merged into `min-width: 45rem` |
| components/auth.css:45, :50 | max 760 | Split auth into one column, brand panel hidden | breakpoint | Auth shell or @container | Done at step 3: merged into `min-width: 45rem` |
| components/content-grid.css:18 | max 720 | Main + rail (1.6fr / 1fr) into one column | breakpoint | Fluid (flex-wrap with a basis) or @container | Moved: to fluid |
| components/hero.css:24 | max 760 | Hero copy + visual into one column | breakpoint | @container (the place is set by `.wf-mkt`) | Moved: to container |
| components/public-footer.css:28 | max 720 | 4 columns into 2 | breakpoint | Fluid, auto-fit | Moved: to fluid |
| components/alert.css:42, 47, 52, 57 | max 520 x4 | The banner stacks: tag, phrase, full-width button | breakpoint | @container (the banner measures its own place) | Moved: to container |
| components/badge.css:6, :37 | max 520 x2 | Badge 56 → 44px, smaller padding | breakpoint | Fluid, clamp() with a floor of 44 up to 520 | Moved: to fluid |
| components/icon-slot.css:52 | max 520 | Icon 56 → 44px | breakpoint | Fluid, clamp() | Moved: to fluid |
| components/privacy-strip.css:28 | max 520 | Strip padding inside `.wf-narrow` | breakpoint | Fluid padding. A rule from the context inside a component: an undeclared variant | Moved: clamp or into a pattern |
| patterns/outcome-head.css:13 | max 520 | Padding under the lead | breakpoint | Fluid padding | Moved: to fluid |
| patterns/feature-section.css:16 | max 720 | 3 cards into 1 column | breakpoint | Fluid, auto-fit | Moved: to fluid |
| layout.css:11 | max 720 | `.wf-grid4` 4 → 2 | breakpoint | Fluid, auto-fit | Moved: to fluid |
| layout.css:38 | max 720 | `.wf-contact`: form + aside into one column | breakpoint | Fluid, flex-wrap | Moved: to fluid |
| base.css:83 | max 520 | Side margins of `.wf-content` narrower | breakpoint | Fluid, clamp() for padding | Moved: to fluid |
| components/disclosure.css:37 | reduced-motion | No chevron rotation | not width | Stage 11 | Stays: outside this stage (stage 11) |

### A3. Fluid and container that the system already has

| What | Where | Mechanism | Remark |
|---|---|---|---|
| Library grid `repeat(auto-fill, minmax(var(--size-progcard), 1fr))` | layout.css:29 | fluid | The only auto-fill in the system. The 240px minimum is set in px, to be converted to rem |
| flex-wrap x8 | alert, app-footer, program-card, switch, layout x2, oneoff, action-pair | fluid | Works, stays |
| Type scale: 6 clamp() in px with pure vw (`--text-display`, `-read`, `-hero`, `-section`, `-quote`, `-code`) and 10 fixed steps `--text-11` ... `--text-26` in px | tokens.css:113-128 | fluid | Pure vw in the middle breaks zoom (WCAG 1.4.4), and px does not hear the user font. Step 2 moves the scale to rem with an rem term |
| Containers `--size-content` 1140, `--size-auth` 960, `--size-narrow` 480, `--size-dialog` 440 | base, appbar, footers, auth, dialog | container | All in px. Step 2 provides `--container-page` and `--container-text` in rem |
| Line measure 18ch, 44ch, 46ch, 54ch, 60ch, 62ch | hero, pulse, state, oneoff, base (lead) | container | Six different measures. At step 2 they are reduced to one or two |

### A4. What lies in the frozen corpus and arrives at stage 12

- **Inline @media on 7 grey screens:** `about` (team, 720), `contact` (720), `pricing` (plans, 720), `security-privacy` (steps, 720), `legal` (720 and 721, sticky table of contents), `invite-owner` and `upgrade` (plan grid, 460). If they are copied as they are at stage 12, the adaptivity spreads across screens again. The rule "no @media in a screen file" exists for exactly this reason.
- **Inline container widths on 21 grey pages:** 560 (owner-dashboard, settings-account, contact-error, team-roster-empty), 720 (pricing, about, legal, settings-plan, settings-notifications and others), 640 (settings), 600 (owner-digest), 520 (upgrade, payment-failed, cookie-consent-manage), 400 (toast). Hence 13 different container widths in the product.
- **Divergence between grey and the system:** the narrow column is 460 in grey and 480 in the system; the state measure is 42ch against 46ch; the heading is `clamp(22px, 3vw, 30px)` against `--text-display clamp(26px, 3.4vw, 34px)`. These are decisions of stages 07 and 08, not defects, but they must be named for stage 12.

## Part B. Width audit: what each screen does with more width

Corpus: all 99 grey pages, grouped by the 47 nodes of `screens.md`. States live in the layout of their node, exceptions are named in the row. The question for every screen: what does a wide screen give the person in this task. "New behaviour" is taken only with a job from `jtbd.md` or a barrier from `cjm-as-is.md`.

| Node | Pages | What the person does here | Category | How it is achieved | Job or reason |
|---|---|---|---|---|---|
| 0.0 Home | index, home-operator, home-owner | Priya decides whether to start | wider: grid | hero copy + visual (container), feature 3-up and numbers 4-up (auto-fit), heading measure 18ch and lead 62ch | more arguments on one screen |
| 1.0 Pricing | pricing | Compares Free, Starter, Growth | wider: grid | plans side by side, auto-fit (inline @media 720 in grey) | plan comparison |
| 1.1 Security and privacy | security-privacy | Checks the privacy mechanism | wider: grid | hero + a row of steps (auto-fit; inline 720 in grey), FAQ in a measure | the steps of the mechanism are visible at once |
| 1.2 About | about | Learns who is behind the product | wider: grid | feature section, team grid (auto-fit; inline 720 in grey) | |
| 1.3 Contact | contact, contact-error, contact-sent | Writes to support | wider: grid | form + aside (flex-wrap). contact-sent is the same. contact-error has no aside (inline 560): the states diverge | |
| 1.4 Help | help | Looks for an answer | wider: grid | hero with search + screenshot, FAQ lists in a measure | |
| 1.5 Segment landing | segment-landing | Arrived from a search on a topic | wider: grid | feature section, auto-fit | |
| 1.6 Legal | legal | Reads a long document | wider: air | document in a measure of about 70ch, table of contents beside it and sticky (inline 720 and 721 in grey) | the table of contents exists at 360 too, on top: the behaviour is the same |
| 2.0 Sign up | signup, -error, -loading | Creates an account | wider: grid | split auth: a brand panel with three arguments appears (today at 760). -error and -loading have no split: the states diverge | arguments beside the form, the form stays one column |
| 2.1 Log in | login, -error, -loading | Logs in | wider: grid | as 2.0 | |
| 2.2 Magic link sent | magic-link-sent | Goes to the mail | same | narrow column | |
| 2.3 Invalid link | link-expired | Asks for a new link | same | narrow column | |
| 2.4 Reset password | reset-password, -error, -loading, -success, -request x4 | Asks for a link, sets a password | same | narrow column | |
| 3.0 Company setup | onboarding-company x3 | Wizard step 1 | same | narrow column | J6: a linear 5-minute wizard, width gives nothing |
| 3.1 First program confirm | onboarding-program x3 | Accepts the program | same | narrow column | J6 |
| 3.2 Invite team | onboarding-invite x2 | Invites the team | same | narrow column | J6 |
| 3.3 Invite-send error | invite-send-error | Resends the failed ones | same | narrow column | |
| 4.0 Dashboard (etalon) | dashboard x7 | Reads the score and the next step | wider: grid | pulse and rail side by side (content grid, today 720) | E1, J1, J2: score, trend and privacy in one glance |
| 4.1 Team pulse | team-pulse x6 | Works through the read | wider: grid | content grid | J1, J2 |
| 4.2 Threshold alert | threshold-alert x4 | Understands what changed | wider: grid | full-width banner + content grid | J2 |
| 5.0 Program library | program-library x4 | Chooses a program | wider: grid | auto-fill, already fluid | the split-view candidate with 5.1 is rejected, see below |
| 5.1 Program detail | program-detail x7 | Runs the program | wider: grid | content grid of cards + description in a measure | |
| 5.2 Check-in setup | check-in-setup x3 | Sets up the questions | wider: grid | questions + privacy preview side by side | J3 is visible during setup |
| 6.0 Team roster | team-roster x7, and later its dialogs, -sent and -code | Invites and resends | wider: grid | invite card + list. 6.1 manage is a dialog, same | |
| 7.0 Share with owner | share-owner | Hands the read to the owner | wider: grid | content grid | S2, J1 |
| 7.1 Invite owner + upgrade | invite-owner, -sent | Invites the owner | wider: grid | content grid; the plan grid measures its own place (inline 460 in grey). -sent is the same | |
| 7.2 Upgrade | upgrade | Decides about payment | same | dialog of fixed width; the plan grid inside measures the dialog (@container) | |
| 7.3 Payment failed | payment-failed | Fixes the payment | same | dialog | |
| 8.0 Settings | settings | Chooses a section | wider: air | list in a container (inline 640 in grey) | split-view 8.0 + 8.x is rejected, see below |
| 8.1 Plan | settings-plan, on Free and on Growth, and the states of a change | Looks at the plan and invoices | wider: grid | content grid | |
| 8.2 Privacy center | settings-privacy | Checks what the owner sees | wider: grid | content grid | J3 |
| 8.3 Notifications | settings-notifications | Turns on emails | wider: air | list in a container (inline 720 in grey) | |
| 8.4 Account | settings-account, -delete, -email, -password and their states | Edits the account | wider: air | form in a container (560 in grey); deletion is a dialog | |
| 9.0 Owner dashboard | owner-dashboard, -empty | Marcus reads the number and the trend in 2 minutes | wider: air | one column in a measure (560 in grey). Deliberately not a grid | one read, principle 5 |
| 9.2 Owner digest | owner-digest | Reads the email | same | email of 600px, rules of mail clients | |
| 10.0-10.6 Check-in (7 nodes) | checkin-entry, -privacy, -questions x2, -complete, -expired, -already, -submit-error | Yemi answers in under 30 seconds | same | narrow column 480 | J4, J3: the disclosure before question 1 at any width |
| 11.0 404 | not-found | Looks for the way back | same | narrow column | |
| 11.1 500, 11.2 Maintenance | server-error, maintenance | Waits | same | standalone system block, without _nav.js | |
| 11.3 Cookie consent | cookie-consent, -manage | Decides about cookies | same | banner or dialog over 0.0 | |
| 11.4 Toast | toast | Sees the confirmation | same | toast 400px | |

### Estimate

**47 nodes:** same 22, wider 25 (grid 20, air 5), new behaviour **0**. This is an answer, not a failure: step 5 will go in a short form with the reason.

Rejected candidates for "new behaviour". The split-view threshold: two pairs of "list + detail" with a job, or one pair of the main flow.

- **5.0 library + 5.1 program.** The only pair with a job (J6). But it is not in Flow 1: the main flow goes through 3.1, where the product itself chooses the program. J6 reads "tell me what to run", not "let me compare". There is no barrier about comparing programs in `cjm-as-is.md`.
- **8.0 settings + 8.1-8.4.** According to `sitemap.md` this is a utility in the corner, not a tab with a job. No job.
- **4.0 + 4.1.** 4.1 is the detailed view of the same read, not the detail of a list.
- **6.0 + 6.1.** 6.1 is a short dialog, not a screen.

## Part C. Component register: who adapts

Corpus: `inventory.md`, row by row, by level. Screens were counted by script over the grey pages; the numbers matched the "Grey" column in `inventory.md`, except Proof disclosure (there 4; I counted 2 at step 1, rechecked at step 4: 4 is right). "Widest category" is taken from part B.

| Lvl | Component | Pages / nodes | Widest category | Verdict | What exactly |
|---|---|---|---|---|---|
| 1 | Button | 85 / 41 | grid | does not adapt | The width is set by whoever places it (block in a form stack, full width in a narrow banner) |
| 1 | Input | 32 / 17 | grid | fluid | Already in place: width 100% |
| 1 | Select | 2 / 1 | grid | fluid | Already in place: as Input |
| 1 | Checkbox | 3 / 2 | grid | does not adapt | A control of fixed size |
| 1 | Radio option | 6 / 3 | grid | does not adapt | Fills its own row |
| 1 | Chip | 8 / 7 | grid | does not adapt | Row wrapping belongs to the `.wf-tags` helper |
| 1 | Status pill | 16 / 9 | grid | does not adapt | An inline element |
| 1 | Outcome badge | 8 / 7 | same | fluid | Today @520: 56 → 44. Becomes clamp() with a floor of 44 up to 520, zero difference at 360. It stands only on "same" screens, so it never appeared in part B |
| 1 | Metric | 17 / 10 | grid | does not adapt | Grows only through the type scale |
| 1 | Spark | 10 / 7 | grid | does not adapt | Height 56 is fixed, bars in % |
| 1 | Skeleton | 9 / 9 | grid | fluid | Already in place: widths in % |
| 1 | Icon slot | 6 / 6 | grid | fluid | Today @520: 56 → 44. Becomes clamp(), like the badge |
| 1 | Media slot | 6 / 6 | grid | fluid | width 100% is there. Heights 140 and 260px are fixed: a candidate for aspect-ratio, I will check at step 4 |
| 1 | Error text | 7 / 7 | grid | does not adapt | A line of text |
| 1 | Error code | 2 / 2 | same | does not adapt | Grows through the `--text-code` token, which step 2 converts |
| 1 | Document switch | 1 / 1 | air | fluid | Already in place: flex-wrap |
| 1 | Cannot line | 1 / 1 | same | does not adapt | A line of text |
| 2 | Field | 30 / 16 | grid | does not adapt | A stack, takes its width from the place |
| 2 | Copy field | 11 / 5 | grid | fluid | Already in place: min-width 0, the field grows |
| 2 | Card | 49 / 22 | grid | does not adapt | Fills the slot, the place decides the layout |
| 2 | Privacy strip | 42 / 26 | grid | fluid | Today @520 padding in the context `.wf-narrow > .wf-strip2`. A rule from the context in the component: name it or fold it |
| 2 | Alert banner | 3 / 2 | grid | container | Today 4 x @520. Becomes @container, the place is declared by the content column |
| 2 | Pulse card | 9 / 6 | grid | container | Already in place: interpretation at 44ch. The number grows through the scale |
| 2 | Program card | 9 / 3 | grid | fluid | Already in place: stands in an auto-fill grid, the badge row wraps |
| 2 | List row | 19 / 13 | grid | fluid | Already in place: min-width 0. I will check wrapping in a narrow rail (backlog S6, S7) |
| 2 | Claims list | 2 / 2 | grid | does not adapt | A stack of rows |
| 3 | List | 19 / 13 | grid | does not adapt | Takes its measure from the place |
| 3 | State block | 17 / 9 | grid | container | Already in place: 46ch |
| 3 | System block | 2 / 2 | same | does not adapt | Standalone, centred, 100vh |
| 3 | Proof disclosure | 4 / 4 | grid | does not adapt | A disclosure inside a narrow column. Count corrected at step 4: the grey pages carrying `.wf-see` are 4 (9.x check-in privacy, 1.1 Security and privacy, 8.x Settings privacy, 8.x delete account), as `inventory.md` says; the 2 of step 1 was my miscount |
| 3 | Dialog | 7 / 7 | grid | container | Already in place: max-width 440, width 100%. Declares the place for the plan grid inside (7.2) |
| 3 | Hero | 12 / 8 | grid | container | Today @760. Becomes @container, the place is declared by `.wf-mkt`. The measures 18ch and 62ch are already there |
| 3 | Split auth | 2 / 2 | grid | breakpoint | Today @760 hides the brand panel. Auth shell: the measurement at step 2 will show whether it merges with the shell breakpoint |
| 3 | App bar | 97 / 45 | grid | breakpoint | Shell. Today 720 (tabs) and 640 (public links), becomes one breakpoint |
| 3 | Bottom tab bar | 49 / 16 | grid | breakpoint | Shell, the same breakpoint |
| 3 | App footer | 49 / 16 | grid | fluid | Already in place: flex-wrap |
| 3 | Public footer | 16 / 11 | grid | fluid | Today @720 4 → 2. Becomes auto-fit with `--grid-col-min` |
| 3 | Content grid | 33 / 11 | grid | fluid | Today @720. Becomes flex-wrap with a 1.6 : 1 basis (fallback: @container). `container-type` is declared by `.wf-content` in base.css |
| L | `.wf-grid4` | 1 / 1 | grid | fluid | Today @720 4 → 2, becomes auto-fit |
| L | `.wf-tags` | 1 / 1 | grid | fluid | Already in place: flex-wrap |
| L | `.pg-facets` | 2 / 1 | grid | fluid | Already in place: flex-wrap |
| L | `.pg-grid` | 3 / 1 | grid | fluid | Already in place: auto-fill. The 240px minimum is converted to rem |
| L | `.wf-contact` | 1 / 1 | grid | fluid | Today @720, becomes flex-wrap |
| P | Page header | 18 nodes | grid | container | Already in place: lead 60ch. H1 grows through the scale. If a breakpoint is needed at step 4, `patterns/page-header.css` returns (D-27) |
| P | Action pair | 21 nodes | grid | fluid | Already in place: flex-wrap |
| P | Outcome head | 7 nodes | same | fluid | Today @520 padding, becomes clamp() |
| P | Read card | 5 nodes | grid | does not adapt | Stands in the rail, the content grid decides the layout |
| P | Privacy card | 5 nodes | grid | does not adapt | Same |
| P | Form stack | 6 nodes | grid | container | Already in place: narrow column 480 |
| P | Closing CTA | 7 nodes | grid | container | There is no text measure, add `--container-text` |
| P | Feature section | 3 nodes | grid | fluid | Today @720 3 → 1, becomes auto-fit |

### Estimate per level

| Level | In the register | Adapts | Of these already working | Of these changing | Deliberately does not adapt |
|---|---|---|---|---|---|
| Atoms | 17 | 7 | 4 (Input, Select, Skeleton, Document switch) | 3 (Outcome badge, Icon slot, Media slot) | 10 |
| Molecules | 9 | 6 | 4 (Copy field, Pulse card, Program card, List row) | 2 (Privacy strip, Alert banner) | 3 |
| Organisms | 12 | 9 | 3 (State block, Dialog, App footer) | 6 (Hero, Split auth, App bar, Tab bar, Public footer, Content grid) | 3 |
| Layout helpers | 5 | 5 | 3 | 2 (grid4, contact) | 0 |
| Patterns | 8 | 6 | 3 (Page header, Action pair, Form stack) | 3 (Outcome head, Closing CTA, Feature section) | 2 |
| **Total** | **51** | **33** | **17** | **16** | **18** |

Completeness check: all 38 rows of "Every component" from `inventory.md`, the 5 helpers and the 8 patterns are covered, nothing is missing. Outcome badge, Error code, Cannot line and System block stand only on "same" screens: audit B would never have shown them, and yet the badge adapts.
