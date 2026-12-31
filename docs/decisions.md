# Decisions

*Not loaded into any session. Referenced by path, never with `@`. This is where the reasoning lives so that `CLAUDE.md` can stay a list of rules: what we did, why this way, what we rejected and on what grounds. A reviewer who thinks they found a defect checks here first.*

---

## D-01 - Aggregation is structural, not a setting

**Decided:** stage 01, held ever since. The owner and the operator never see a named individual. A score appears only once at least 5 people have answered.

**Why:** in a company with no HR there is no layer between the boss and personal data. If aggregation were a toggle, the promise would be worth exactly as much as the person holding the toggle. Making it structural is the product.

**Rejected:** per-individual drill-down, named timelines, leaderboards. They close no core job and they break J3 (certainty of privacy before responding). The legal validation of "5" is deferred, and the number is marked as an MVP default rather than a legal finding.

---

## D-02 - No live response count during an open cycle

**Decided:** founder decision, June 2026. Neither the operator nor an employee sees a running tally while a cycle is open.

**Why:** in a team of eight, a count that moves right after one person answers identifies that person. The timing-inference vector is specific to small teams, which is exactly our market.

**Rejected:** showing the count to the operator only. It leaks the same signal to the one person whose curiosity the whole privacy model is built against.

---

## D-03 - Wireframes are never coloured in place

**Decided:** stage 04, reaffirmed when planning stage 06. `wireframes/` is grey, and it is frozen after the Voice stage. Colour arrives as copies in `design/`.

**Why:** a stage that overwrites the previous stage's artefact destroys it. If colour landed on the grey files, the grey prototype would stop existing and the "Wireframes: Done" row would start lying. Copies keep the change reversible and let the grey and the coloured screen be shown side by side.

**Rejected:** colouring in place, as the base course lesson does.

---

## D-04 - The sidebar theme carries nine knobs, not eight

**Decided:** 5 August 2026, while building `/_nav.css`.

**Why:** the pipeline names eight theme variables (`--nav-fg`, `--nav-active`, `--nav-muted`, `--nav-rule`, `--nav-badge`, `--nav-w`, `--nav-size`, `--nav-lh`). None of them is the panel surface, and the panel needs one: Brio's pages are dark, and a sidebar with no background of its own would sit transparently over page content on mobile, where the panel overlays the page.

**Rejected:** hardcoding the background inside a `nav-*` rule. That is the exact thing the knobs exist to prevent - the next theme change would need a rule edit rather than a variable edit.

---

## D-05 - Wireframe screens move from a top strip to a side tree

**Decided:** 5 August 2026, superseding the stage 04 decision.

**Why:** stage 04 gave each screen a sticky top strip (node number, current state, sibling-state chips, All screens) and no side panel, on the argument that a prototype screen should be clean chrome-free. With 47 screens and 99 states, a strip cannot show where a screen sits in the product: it shows the siblings of one state and nothing above them. The pipeline contract asks for a wireframe-only side panel with a three-level tree (IA cluster, screen, states), an accordion that opens only the current node, and a link back to the hub. That answers "where am I" without making the reader look at the URL.

**Rejected:** keeping the strip and recording it as a named deviation. It was a real option, and the reason it lost is that the strip's weakness grows with the product, and this product is already at the size where it hurts.

**Consequence:** `wireframes/_nav.js` is reworked and every screen re-renders from it. The grey contract is untouched - this is chrome around the screen, not the screen.

---

## D-06 - User Research merges into `research/`

**Decided:** 5 August 2026. `user-research/` is gone; `personas.html`, `jtbd.html`, `cjm-as-is.html`, `cjm-to-be.html` and their markdown now live beside stage 01 in `research/`.

**Why:** the folder convention groups by what is read and edited together, not by which stage produced it. `research.md` is amended by stage 02, and `personas.md` is amended by CJM. They belong in one folder for the same reason `design/` will hold stages 06 to 11.

---

## D-07 - `ia/concept.html` becomes `ia/concept-map.html`

**Decided:** 5 August 2026.

**Why:** with stage 06 arriving, "concept" means the visual language and lives at `design/concept/concept.html`. One word cannot mean the IA concept map on one page and the visual concept on the next; "open the concept page" stops being an answer.

---

## D-08 - `index.html` is a product home, `overview.html` is a hub

**Decided:** 5 August 2026. In `wireframes/`, the former hub `index.html` is now `overview.html`, and the home screen wireframe is `index.html`.

**Why:** the rule is one meaning per name across the whole project. Opening a stage folder should land on the product's home page; the list of every page is always `overview.html`. Before this, `index.html` meant "hub" in `wireframes/` and would have meant "home page" in `design/`, in adjacent folders.

**Consequence:** node 0.0 Home is served from `wireframes/index.html`, and the 15 references to `home.html` were rewritten.

---

## D-09 - `design/` is the roof of the visual half

**Decided:** 5 August 2026. The root `concept/` folder moved to `design/concept/`.

**Why:** stages 06 to 11 all write into one place, and the values line (plate pixel, theme file, kit, tokens) moves through it without being re-derived. Product pages live flat in `design/`; supporting material lives in subfolders (`concept/`, later `kit/`, `system/`, `visuals/`).

---

## D-10 - Empty stage folders are not created ahead of time

**Decided:** 5 August 2026. `animation/`, `design-system/`, `handoff/`, `responsive/`, `tokens-components/` and `ui-visual/` were deleted, along with their `.gitkeep` files.

**Why:** the route of the project is shown by the registry (`/_nav.js`, with Next and Soon badges) and by the status table in `README.md`. An empty folder adds nothing to that and takes something away: it looks like started work, and it fixes the internal structure of stages 09 to 12 before those stages get to decide it. Stages 10 and 11 grow inside `design/`; stage 12 creates `handoff/` itself.

---

## D-11 - Scope boundary: the three questions, answered

**Decided:** 5 August 2026, answering the questions stage 01 is supposed to ask before anything else.

- **Second language: no.** Brio is English only. Nothing about hreflang, URL structure per language, per-language voice or microcopy keys applies. If a second language is ever wanted, the honest place to decide it was stage 03a, and adding it later means rewriting every IA node.
- **Existing brand or design system: no.** There is no logo, palette, typeface or token set to inherit, so stage 06 takes the "nothing exists yet" route: three brand plates, one chosen.
- **Product size: 47 screens, 99 state pages.** Far above the ~8-screen floor below which stages 07 to 09 stop paying for themselves.

---

## D-12 - The wireframe etalon is 4.0 Dashboard

**Decided:** stage 04. Not the first screen of the main flow, but the working horse with the most reuse: it sets the operator app shell and the pulse card (reused on 4.1, 4.2, 9.0, 9.2) and carries the richest state set.

**Why:** a defect caught on the etalon is fixed once; the same defect found after roll-out is fixed 47 times. The screen with maximum reuse is therefore worth more as an etalon than the screen a user sees first.

---

## D-13 - Brio looks like a privacy product, not a wellness brand

**Decided:** stage 06, steps 1 and 2. Base reference Signal; restraint from Apple; product-as-proof and single-accent discipline from 1Password.

**Why:** the strategic dimension named at stage 01 is employee trust in the aggregate-only model, made visible in the UI. A wellness look undercuts that on sight.

**Rejected:** the category reflex - cream, sage, rounded blobs, soft illustration. It can be guessed from the category without looking at a single line of our data, which is the definition of a model reflex rather than a decision.

---

## D-14 - Brand plate A, chosen with its risk named

**Decided:** stage 06, step 3, by the user, 18 August 2026. Six plates were generated in two rounds; A is the base.

**Why A:** a light airy surface, one blue accent used only for action, soft cards, real photography. It answers A1 (calm, not clinical), A3 (one accent as the single interactive colour) and A5 (human rather than faceless), and it sits closest to Signal, the base direction confirmed at step 1.

**The risk, accepted knowingly:** a cornflower blue accent sits near the category reflex D-13 warns about. The differentiation is therefore carried by the mechanism zones and by restraint, not by hue. If the accent ever reads as anonymous, the honest fix is to shift the blue, not to add a second colour.

**Rejected, and why:** B, indigo and uppercase, enterprise theatre. C, amber on the primary action reads as a warning. D, light teal, the strongest rival, kept as the source of the alert colour. E, graphite, a dark base where the base is fixed light; available later as a dark register. F, plum and moss, editorial and half a step back toward the wellness palette.

**Also decided here:** two things on plate A do not ship. Its headline "Your privacy is our priority" is a promise where A2 requires the mechanism to be shown, and its stock meeting photograph is the stock smile A5 rejects.

---

## D-15 - Layout direction 02, the working desk

**Decided:** stage 06, step 5. Two columns: the pulse, the participation, the privacy line and the next program on one screen without scrolling.

**Why:** it is the composition the operator lives in weekly, and the owner review is meant to take two minutes. A4 survives the density because the read and the next step stay inside the pulse card and never split into a bare metric tile.

**The standing constraint that comes with it:** density is the shortest path to the clinical feel A1 rules out, so every row added to the rail has to earn its place.

**Rejected, and kept:** 01, a single wide column, is calmer but pushes participation and the privacy line below the fold on the screen used weekly. It remains the right shape for the employee check-in, where there is one question and one action. 03, the evidence band, expresses A2 most strongly, but a permanent proof panel competes with the one main action per screen; its panel survives as a pattern on the privacy surfaces.

---

## D-16 - There is no success colour in this language

**Decided:** stage 06, steps 6 to 8, while colouring the confirmation screens.

**Decided:** Brio has an alert colour and no success colour. A confirmation states the fact in ink and in the soft accent, and never celebrates.

**Why:** voice principle P3, honest signals and never flattering ones. A green success state is the product congratulating itself for a person answering one question about a hard week. The same reasoning removed the coloured bar down the side of the alert banner: a dip is marked by the warning icon and the tag, then described in words.

**Consequence:** the only semantic colour in the palette is the alert red, and it is still a candidate carried from plate D. It is fixed for good at stage 07, where every error state lives.

---

## D-17 - The sample is seven screens, chosen by what they add

**Decided:** stage 07, step 5. The screens coloured are Home, Programs and its empty state, Team and its manage dialog, Sign up and its error, Contact and its confirmation, beside the Dashboard with six states and the whole employee check-in from stage 06. Twenty-four state pages of ninety-nine.

**Why these:** the criterion is not "representative", it is how many different components and how many of the heaviest layouts they cover between them. All three levels of the ladder had to appear, plus the densest screen, a form, a list, and an empty or error state. A screen that adds no new component was not taken, because it proves nothing.

**The signal that stopped it:** the kit stopped growing on the sixth screen. Sign up and Contact added arrangements, not components. That is the saturation signal the pipeline asks for, so the sample stops at seven rather than running on.

**What this costs, stated plainly:** the roll-out at stage 12 will build the other 75 state pages. That is deliberate. A screen is built once, when the system, the responsive rules and the motion already exist, rather than three times.

---

## D-18 - The kit keeps the wireframe class names

**Decided:** stage 07, step 3, against the letter of the stage pack, which says not to carry the `wf-` scaffolding into the kit.

**Why:** every product screen in `design/` is a copy whose markup must match its grey original class for class. That diff is the only proof that a copy owns the visual layer and nothing else, and it is checked on all 24 pairs. Renaming the classes in the kit would break the proof on every screen at once, and would have to be repeated for all 75 screens still to come.

**What it costs:** the kit carries a prefix that says "wireframe" while holding the product's real values. Stage 08 splits the file and may rename then, when a rename can be done once for the whole system rather than screen by screen.

---

## D-19 - Photography explains the product from outside, and stays out of the interior

**Decided:** stage 07, step 6, resolving a divergence between attribute A5 and the mockups.

**Decided:** photographs live on the public surfaces and the sign-up panel, and in any wireframe that holds a media slot. Inside the operator dashboard and the employee check-in there is none.

**Why:** a picture of strangers on the screen where somebody reports a hard week is decoration, and A3 rules decoration out. A5 grew from "a knowledgeable peer, not a data terminal", and a peer speaks plainly rather than decorating the room. Inside, the human register is carried by wording, by the human scale of the type, and by the soft accent.

**Also decided here:** the imagery is Brio's own from now on, generated in one recorded colour grade rather than taken from stock, with the prompts kept in `design/visuals/README.md` so the style is reproducible. The trade is stated in that file: the product gets consistent imagery of its own and gives up any claim that these are real customers.

---

## D-20 - Two levels of token, and the class names stay

**Decided:** stage 08, steps 2 and 3.

**Decided:** `design/system/tokens.css` has exactly two levels, primitive and semantic. Colour is read only through a semantic role; geometry is read from primitive directly. A component token is created point by point, only where a state lands on no existing role, and this stage produced **zero** of them, because every state landed.

**Why not three:** a blanket component level is a third set of names to rename through and buys nothing. Changing the colour of a button would mean opening three files instead of one.

**Why colour and geometry differ:** what a role exists for is being overridden. A theme and a rebrand override colour. A radius and a spacing step have nothing to override, they simply repeat.

**D-18 is extended rather than overturned.** The system keeps the `wf-` class names. Stage 07 kept them so that a normalised diff of each coloured copy against its grey original could prove that the copy owns the visual layer alone; that proof is worth more than a tidier prefix, and it will be worth more again at stage 12, when 75 more screens are built from the same grey markup. The rename map of step 2 therefore has four rows, and three of them change no markup at all: what they change is which file a rule lives in.

---

## D-21 - The three changes of look, and the rule that made them findable

**Decided:** stage 08, step 4.

**Decided:** three things look different after this stage, and nothing else does.

1. `--line-control` went from `rgba(91,97,113,.28)` to `.70`. It is the whole visible boundary of five controls and it measured **1.5:1** where WCAG 1.4.11 asks 3:1.
2. The selected chip's border went from transparent to the action colour. Its soft accent fill measures 1.87, and a state signalled by one fill below 3:1 is not signalled.
3. The program library's grid lays out, because `--size-progcard` was referenced at `kit.css:638` and declared nowhere, which made the whole `grid-template-columns` declaration invalid.

**Why they were invisible until now:** stage 07 measured contrast and reported none failing, and that report was honest for what it measured, **every text node against its resolved background**. A border is not a text node. The third axis of stage 08, ink against fill against line, is what put the question to it, and each surface brought its own threshold.

**What is not in this list, deliberately:** `--line-hover` was re-pitched in the dark theme at step 7. The pixel comparison runs in the light theme, where that value did not move, so it is counted in the theme line of the proof page instead of in the three named lists.

---

## D-22 - The dry run finds holes and builds nothing

**Decided:** stage 08, step 9.

**Decided:** the paper pass over the still grey product found five classes standing on two or more grey screens that the system does not have, and **none of them was built**. Every one went to `design/kit/docs/backlog.md` with a reason and stage 12 named as the closer.

**Why not build them:** all five are **variant questions rather than missing components**. In each case the system already holds the family and what is unknown is whether the grey screen shows a new value on an existing axis or a new anatomy, and that is answered by colouring the screen. Building five components to be safe would put five rows in the registry that the roll-out then has to merge back, and a merge costs more than a gap that is written down.

**What it buys:** stage 12 starts from a list of five known questions instead of a blank sheet, and the first act on each is a decision recorded in the inventory before any css is written.

---

## D-23 - Stages 08 to 11 become one group in the roadmap, and Rollout gets its row

**Decided:** stage 09, entry gate.

**Decided:** in `/_nav.js` the four stages that lead into `design/kit/` are children of one group, "Design System": Tokens + Components, System guide, Responsive, Animation, with `wip:true` on the group. The roll-out is its own row, "Rollout (full product)", between the group and Handoff, and the README status table carries a Rollout row.

**Why now:** stage 08 should have built the group at its first step and closed with flat rows instead. Stages 10 and 11 set `done:true` on their child of the group and read the counter `3/4` and `4/4`, so a missing group would have broken the hand-over two stages later. Rollout was missing from both status owners while README and the backlog already pointed at "stage 12" four times.

**What else the gate found:** the stage list on the root `index.html` is written by hand and had not moved since stage 05. It still read Concept as Next and UI + Visual and Tokens + Components as Not started, on the deployed front door. It was corrected by hand.

**Open:** that list is a third place that holds status, beside README and `/_nav.js`, which is exactly how it went stale. Rendering it from the registry would remove the copy; it is not done here because the front door carries a note and links per stage that the registry does not hold. Until it is decided, the closing ritual of every stage updates it alongside README.

---

## D-24 - A pattern selects the markup that exists, and no screen changes

**Decided:** stage 09, step 1.

**Decided:** the seven patterns in `design/system/patterns/` address compositions through the markup the screens already carry (`.wf-btns`, `.wf-narrow:has(> .wf-badge)`, `.wf-card .wf-metric + .wf-micro` and so on). No pattern class was added to any screen, so "moving the screens onto the pattern" changed no html at all: what moved is where each composition rule lives. Every rule was cut from its old file (`button.css`, `badge.css`, `metric.css`, `privacy-strip.css`, `icon-slot.css`, `base.css`, `layout.css`) and pasted into the pattern, never copied.

**Why not new classes, as the pipeline pack suggests:** two rules of this project forbid it. A coloured copy owns the visual layer only and "asks markup that already exists, never a class added for the occasion" (`CLAUDE.md`, Concept onward), and the zero structural drift between every copy and its grey original is the proof stage 06 to 08 rest on (D-18). A pattern class on a copy would break that proof on the first screen, and at stage 12 the roll-out would have to add it to 75 screens by hand. Selected through existing markup, a pattern reaches the grey screens the moment they are coloured.

**Proof:** 24 coloured screens at 360 (measured `clientWidth` 360) and 1280, both themes, computed style of every element before and after: 0 differences in 96 dumps; 48 screenshot pairs at threshold 0: 0 differing pixels. The instrument was checked against a control: with one pattern's `@import` removed it reported 1384 differences on 9 screens.

---

## D-25 - The page header gets one rule, and it is the only change of look in stage 09

**Decided:** stage 09, step 1, by the user.

**Decided:** `design/system/patterns/page-header.css` holds one declaration, `.wf-content > header > .wf-lead { margin-left: 0 }`. The page header stands on 17 grey screens but had no rule of its own to move: it was carried by base type alone. Extracting it exposed a defect: `.wf-lead` carries `margin: 0 auto` in `base.css`, so under a left aligned h1 the lead sat as a centred block, 213px right of its own heading on `program-library` and `program-library-empty` at 1280.

**Why it survived two critiques:** stages 07 and 08 measured contrast, overflow at 360 and the computed style against the previous stage. All three compare a screen with itself or with its own earlier state, so a defect present from the start reads as correct. Only the first look at the header as a composition, with the h1 and the lead side by side, put the question.

**Why not leave the pattern without a file:** a pattern that stands on 17 screens and has no rule is not empty, it is undocumented; this rule is the first thing it owns, and stage 10 will add its breakpoints here.

**Proof:** the computed style diff against the state before stage 09 reports exactly this rule and nothing else: `margin-left` 213.25px to 0 on one element of two screens, at 1280 only, in both themes. At 360 the lead fills the column and nothing moves. 46 of 48 screenshot pairs are byte identical; the two that differ are those two screens at 1280. The grey pages are untouched, and the 14 grey page headers that carry a lead will wear the rule when stage 12 colours them.

---

## D-26 - The lead aligns with its heading at the root, and the self-sufficiency test closes seven gaps in the system

**Decision.** At stage 09 step 5 the user chose to close S1, S2, S3, S4, S5, S8 and S12 of the self-sufficiency backlog in the system before the stage closes. S2 is closed at its cause: `.wf-lead` in `design/system/base.css` no longer carries `margin: 0 auto` but `margin: 0 0 var(--space-5)`, so a lead stands at the edge of its own heading in every context. The page header rule of D-25 became a second copy of that and was removed; `patterns/page-header.css` keeps its file and its page with no rule.

**Why at the root.** The step 5 test found the D-25 defect again inside a card on 7.0 (132px off its h2 at 1280), and a scan of every coloured page found it a third time in the public hero of contact (197px). Three contexts and one cause is a base rule, not three patterns. Every centred lead in the product is centred by `text-align: center` in its own pattern (Outcome head), and a centred block inside a narrow column measured no change, so nothing that was meant to be centred moved.

**What else.** Spark gets a 58% step (S1). Content grid spaces the block after it by one grid gap (S3). Action pair gets two contexts, after a Privacy strip and before the helper line (S4, S5). Every link reads `--color-focus` on `focus-visible` (S8). The "what they never see" one-off leaves `oneoff.css` and becomes the Cannot line component, level 1, on its second job (S12); 7.0 moves onto it at stage 12 because its grey original is frozen. The decision card and the owner pulse with a metric reached three screens and stay candidates until stage 12 can prove them in colour (S9, S10). The 7.0 copy conflicts go to the voice pass of stage 12 (S13).

**Measured.** Computed style on all 25 coloured pages, both widths and both themes, against a capture taken before the change: the look moved on share-owner, contact (hero lead), index (helper line under the hero buttons, 12px) and nowhere else. program-library kept its look; only an invisible right margin changed.

---

## D-27 - What stage 09 made a pattern, what it did not, and what it left to the roll-out

**Patterns extracted, eight, each on three grey screens or more:** Page header (18), Action pair (21), Outcome head (7), Read card (5), Privacy card (5), Form stack (6), Closing CTA (7), Feature section (3). Seven have a file in `design/system/patterns/`. The Page header has none since the close of the stage: its one rule became the root rule of D-26, the pack allows no empty file, and by the user's decision the file and its `@import` were removed while the pattern keeps its page and registry row. The next arrangement the composition needs creates the file again.

**Rejected, with the reason.** The marketing page (a Hero, sections, a Closing CTA) stands on six screens but is the template of a whole page, not a block inside one; its one rule lives in `base.css`. A page header followed by a Content grid or by a section, five screens each, has no rule of its own and folds into the Page header. Six components that never repeat on a screen became composition bans instead (U3 to U7), by the same count read the other way.

**No component level of token.** The pack allows one point by point where a state lands on no role; none did. Every state of every interactive component reads a semantic role present in both themes, and the stage added no colour role at all (one primitive height step for the Spark).

**Candidates waiting.** Settings list page (8.0, 8.3) and icon beside the privacy strip (1.0, 1.4) on two screens. Decision card (4.2, 5.1, 7.0) and owner pulse with a metric (9.0, 9.2, 7.0) on three since the test of step 5, held by the user until stage 12 colours their screens and the pattern can be proved in pixels.

**Left to the roll-out by decision:** the Chip used as a label on nine grey screens, the section headings and lists of 7.0, the copy conflicts of 7.0 for the voice pass, the nested Pulse and List inside a card (backlog S6, S7, S11, S13, V5, V10). The group counter "2/4" the pack asks for in the roadmap was not added: the root renderer has no counters, and one number is not worth a change to the render of every page.

## D-28 - One breakpoint, and it is the shell's

**Decided.** The product has one breakpoint, `--bp-shell-wide: 45rem`, named by what changes at it (the shell turns wide), not by a device. Below 45rem the auth form column falls under 20rem, the width the same form has on a 360px phone; that is the narrowest content that breaks, and the shell changes once, there. In rem, so a reader with a larger browser font gets the narrow shell longer (measured: with the font at 200% the shell stays narrow at 1280 and turns wide at 1600).

**Rejected.** 768 and 1024, because they are devices and not content. A second breakpoint at 760 for the auth split alone, because two numbers for one kind of change make two shells. 520, because everything that changed there (the badge size, the page inset, the alert stacking, the outcome lead) was a size or a place question and is now answered by `clamp()` and `@container`. The pack allows two breakpoints as a ceiling; the audit found one change of behaviour, so there is one.

**A media query cannot read a variable.** `@media (min-width: var(--bp-shell-wide))` never matches and raises no error, so the query carries the literal `45rem` and the token is the registry it is checked against. Codex flagged the token as having no reader; it now has one, `responsive.html`, which reads it and checks the shell's literal against it live.

## D-29 - The shell is form A, and components measure their place

**The shell, form A.** From 45rem the four operator tabs move into the app bar and the bottom tab bar is removed from the page (display: none, so out of the accessibility tree as well). Form B, a rail, was not taken: the navigation model of stage 03a has four top-level items and no permanent second level, and no screen claimed side space. Form C, no change, would have left a phone's navigation on a desktop. Chosen by the user from three forms derived from 03a; the model itself was not reopened.

**Containers, not more breakpoints.** A component does not know whether it stands in a wide column or a narrow rail, so it measures its place. The content column `.wf-content` declares `container-type` (the placer declares it, never the component), and seven rules measure it on three thresholds: 30rem, 42.5rem and 45rem, each the content column of a screen width the product already switched at, so nothing moved on a screen without a scrollbar. The fallback considered first in each case, `auto-fit` or `flex-wrap`, was rejected where it produced a row with one orphan card (three or four items) or broke the column ratio (1.6 : 1, 1.4 : 1). The public footer, which runs full bleed under the page, answers the shell query instead, as part of the frame.

**Accepted side effects.** Under a classic 15px scrollbar a container switch happens about 15px later than the window width it was tied to: the block turns when its own room runs out. On the coloured stand the portfolio rail takes 220px from 900px, so container-driven blocks step back to one column between 900 and about 940 to 980px; the product has no rail. Both are recorded in `responsive.md`, Container thresholds.

**Two exceptions to "zero difference at 360", accepted by the user.** The loading column of 4.0 (248 to 313px) and the "14 more team members" row of 6.0 moved at 360, both defects the container work exposed. Every other value at 360 is unchanged in geometry over the whole stage.

## D-30 - No new behaviour at width

The audit of 47 nodes gave none the verdict "new behaviour": 22 stay the same, 25 get wider (grid 20, air 5). Split view was the only candidate shape, and its threshold (two "list + detail" pairs with a job, or one pair of the main flow) was not met: 5.0 + 5.1 has a job but is not in the main flow, which goes through 3.1 where Brio chooses the program; 8.0 + 8.x is a utility without a job; 4.1 and 6.1 are a view and a dialog, not the detail of a list. So no split view, no "nothing selected" state, no new copy and no new surface. Step 5 ran in its short form.

## D-31 - Four durations and three curves, and where each came from

**Decided.** 150ms for an answer, 220ms for a link inside a component, 320ms for a large element arriving, 1.6s for the loop of the Skeleton and nothing else. 150ms is the one duration the census found; the next two are steps of about one and a half. The fourth is the user's decision of step 1: a rhythm is not a speed, and none of the three could carry it. Three curves, no overshoot: standard, enter, exit. One distance, 12px, for the Dialog. None of them has a theme pair, because a duration is not a colour.

**Rejected.** A second, smaller distance: no moment needed it. A duration read off a reference: the references (live pages of Headspace, Workleap and Typeform, since MotionSites had no free prompts left) gave the direction and the fade only. An animated height for the Proof disclosure: it computed the layout 38 to 41 times where the fade did it twice.

## D-32 - Colour may move, and a focus ring may not

**Decided by the user.** The pack allows `transform` and `opacity` only. Almost every answer in Brio is a change of ink, fill or border, so those three may transition as well: they repaint and do not touch the layout. Measured with the processor slowed six times, they cost no layout and no long frame. A real phone was not measured.

**At once, on purpose.** The focus ring, because a person on a keyboard is looking for it. The underline of a link, because a browser draws it in whole pixels and a transition would only delay it. An error, a success and an empty state, because the sentence is what the person needs.

## D-33 - No motion between documents, and none at the shell switch

**Decided by the user on 22 December 2026.** Every screen is a document of its own, and all the links the inventory found are movements inside one. A view transition declared once in `base.css` and a special case for one flow were looked at and not taken. The switch at 45rem happens while a person drags the edge of the window and looks at the edge.

**A coloured screen and its dialog stay two documents.** The structure and the set of states belong to `wireframes/`, so the dialog stands open on its own page and does not move in the prototype. Opening in place, with the focus and the keys, is live on `design/kit/dialog.html`, and stage 13 hands it over from there. The other way needed a shared script on seven screens.

## D-34 - Less motion through the tokens, with no net over everything

**Decided by the user on 22 December 2026.** `prefers-reduced-motion` redefines the motion tokens, so a component that reads them obeys by itself. The two things a token does not reach are closed by name: the loop is switched off in `skeleton.css`, and the smooth scroll is asked for only where the person has not asked for less motion.

**Rejected.** One rule on `*` that cuts every duration. It would protect a person from a number written by mistake, and it would also make the check green over that mistake. `design/kit/tools/motion.mjs` fails on it instead and names the element.

## D-35 - Eight batches by flow, and the contract tested on the first

**Decided by the user in December 2026.** The 74 grey pages were dressed by flow, not by the alphabet and not in equal parts: 4.1 and 4.2 first, because they carry the most components, then onboarding, access, programs, team and settings, owner and payment, public and system, and the five LATER nodes last, so that the product is in colour whole. The first batch tested the contract, not the look: a defect of the contract costs every screen after it.

**Where the pack was not followed.** An agent took one to four nodes of one flow, not one screen; a batch was 5 to 12 files; one critique covered two batches. The reason is one: screens of a flow share data and words, and split between agents they drift.

**Outside the volume.** States and documents that IA names and no grey screen has. The rollout dresses what is finished; they are listed for stage 13.

## D-36 - The text of the coloured screens left the grey ones behind

**Decided by the user, batch by batch.** At the start the grey screen won over the inventory of texts. The critiques then found promises the product could not keep, and they were changed in colour only, because `wireframes/` is frozen: a score appears only after the check-in closes and only with at least 5 answers (D-02 held to the end); "your name is never shown with your answers" in place of "anonymous", since an answer must stay deletable; no invented customers, no "proof" without one; no advertising cookies; no note of the prototype in shipped copy. From here the text belongs to `voice/docs/microcopy.md`.

**Rejected.** Editing the grey screens too: it would open a frozen stage for a copy nobody ships.

## D-37 - What entered the system, and what left it

Five components entered: Requirements list, See row, Plan card, Question set, Toast. Most were missed by the inventory of stage 07 because their look lived in an inline style or in the `<style>` of a grey page, and an inline style has no class to count. The Document switch left with its only reason, the tabs of 1.6. The Decision card (S9) and the score block (S10) did not become patterns: counted in colour, neither stands whole on three screens.

**Rejected.** Keeping an unused component "for later": git keeps it.

## D-38 - The content column is `main`

**At the final critique.** The whole prototype page stood inside `<main>`, as in the grey files, so a screen reader had no way past the bar. The column became `<main class="wf-content" id="content">` on every screen, with a skip link where the bar carries links. It is the one place where the coloured markup differs from the grey on purpose. At rest nothing moved (396 captures).

## D-39 - What the files did not say about behaviour

**Accepted by the user on 22 December 2026, at the hand-off,** as recommendations of Claude for questions a new developer could not answer from the repository. They describe the MVP, not a promise to a customer. No screen changed.

1. A cycle opens on the send day and closes at the end of the fifth day, in the time zone of the company. The score follows the close.
2. A program ended during an open cycle lets that cycle run out and be scored. No new one starts.
3. The alert is on when two closed cycles in a row are each lower than the one before, one point or more in all. **A hypothesis,** to be tuned on the first teams.
4. The bands of the score belong to the product owner and are set before launch. Until then "Dipping" stands only together with the alert.
5. Ten seconds of loading become the error state. No connection is the same state. There is no offline mode.
6. Fields are checked on submit, with the focus on the first wrong one, which is then checked while it is corrected.
7. One program runs at a time, on every plan. A full library is a choice, not parallel runs.
8. Every company size starts with Steady Weeks until there is content for others.
9. No toast and no undo after ending a program: the dialog has already asked. The Toast component waits in the system.
10. Answers that could not be sent wait in the browser of that device only, until they are sent or the cycle closes.
11. ~~A plan smaller than the team is refused, with the reason and a link to the roster.~~ Replaced by D-41 on the same day: it blocked cancelling.
12. An email link can be asked for again after one minute.
13. The owner is not a seat. A seat is a person on the team roster.

**Left open on purpose:** recognising and deleting an answer without tying it to a name, and everything about storage, backups, encryption and access. Both need engineering and a lawyer, and an invented answer would become a promise.

## D-40 - What a newcomer has to know and no file said

**Written on 22 December 2026, at the hand-off, step 5.** Practice that was followed and never recorded, and the answers to the questions of the agent who read the repository with a clean context.

1. **A new state or screen is drawn from its IA node straight into `design/`.** No grey file is made for it: `wireframes/` is frozen.
2. **A new composition is counted on the coloured product.** Three screens still make a pattern. The grey count of D-24 holds for the eight patterns that came from it. Confirmed by the user on 22 December 2026.
3. **This repository is a prototype and a reference, not an application.** No data, no API, no router. The stack is not chosen, and neither is the place where the application will live.
4. **Light is the main theme.** Dark is complete and has no switch in the product; the switch in the strip belongs to the prototype.
5. **The author of the project decides after the hand-off,** through GitHub Issues. While there is no answer: the decisions, then the flows, then the node, then the choice that shows less about a person. What is stored about an employee, and what a lawyer must confirm, always wait.
6. **A dialog is one centered panel at every width, with no X.** IA asked for a bottom sheet with an X; the product was built without them, accepted without them, and the node now says what ships.
7. **`microcopy.md` owns the text and the IA node the set of blocks.** "The grey screen wins" was a rule of the roll-out and ended with it.

## D-41 - Changing the plan

**Decided by the user on 22 December 2026,** on the findings of the first exam of the hand-off: an agent built the change of plan from the documents alone, and the documents did not say these things.

1. **A move to a smaller plan is never refused.** Help promises that a person can cancel at any time by moving to Free, and a refusal would break it for every team above 10. The paid plan runs to the end of its cycle; then no new check-in starts until the roster fits. Nobody is removed automatically.
2. **"51 to 200+" is who Growth is made for,** not a minimum.
3. **A change between plans starts with the next billing cycle and charges nothing before.** Free to Starter is charged at once, on 7.2.
4. **"Change plan" opens the next plan up.** The others stand in the list beside it.
5. **The screens of the exam stay in the product:** six states of 8.1, drawn straight in `design/`.

## D-42 - What the second exam left open

**Decided by the user on 22 December 2026.**

1. **The password reset request stays in the product,** four states of 2.4. Before it, "Forgot password?" opened the form for a new password with nobody asked for an email.
2. **The answer to a reset request is the same for every address.** A different one would tell a stranger who has an account.
3. **A company that moves to Free keeps its history, hidden,** and sees it again on a paid plan. How long it is kept stays open with the other questions of data.
4. **The last choice of a plan counts.** It replaces a change that waits for its date, and the dialog says so.
5. **A new reset link cancels the older one,** and the page of a stale link says to open the newest email.

## D-43 - Horizon, the new look

**Decided by the user on 23 December 2026,** after two rounds of directions and a third round on the chosen one (`design/concept/redesign.html`).

1. **Horizon is the look of the product.** The team is a landscape: sunset when it is steady, rain when it dips, fog while a check-in is open. The other directions stay on the page as examples.
2. **Loud sky, quiet ground.** Forms, lists, tables, dialogs and settings have no picture.
3. **It replaces the rules of stage 06** that forbade gradients and bright screens, the single blue accent, Inter, and layout direction 02 as the shape of the dashboard. It keeps what those rules protected: no individual is shown, a dip is called a dip, nobody is congratulated, one main action on a screen.
4. **A sky is a state, not decoration,** and it is never the only sign: the word stands beside it.
5. **The product moves in batches.** The first six screens are 0.0, the three states of 4.0, 10.2 and 6.0. The live site stays on v1.0 until the user says otherwise.
6. **Only Monday is a send day in the first version,** a team of 18 is 18 seats and $90 a month everywhere, and "Send answers" waits for a choice (audit round 2).

## D-44 - The home page sells, an action stands under its sentence

**Decided by the user on 23 December 2026,** after the first six screens of Horizon.

1. **Every part of 0.0 that shows something leads to the next step.** The user: "we have to sell the product, not only tell about it". Four program cards, the example of a closed week, the ground of privacy and three plans each carry an action. The labels stay few: "Start free", "Start with" and the program, "Choose" and the plan.
2. **Plans are compared as cards, with the action above the list.** Seen in the pricing sections of Mobbin the same day: Grok, Polar, Agentmail, Exa and Photon show plans side by side, Grok puts the action above the list and marks one plan, Agentmail and Exa ask how much is needed and answer with a price. Brio asks how many people are on the team.
3. **An action stands under the sentence that asks for it, on the left edge of the word.** On 4.0 it stood on the far side of the picture with no visible reason. The sentence now names the reason.
4. **A company on Free with more than 10 people** follows the rule of D-41: no new check-in starts until the roster fits or the plan is a paid one.
5. **A program that starts on a Friday or at the weekend** sends its first check-in on the next Monday.
6. **Fog also stands where there is nothing to read:** no score, no program, a page that could not load.

## D-45 - Horizon on the owner screens, the check-in, and the way in

**The batch was approved by the user on 23 December 2026.** The choices inside it were made while building; the user accepted them on 23 December 2026.

1. **A short task stands in a Split:** the picture on one side, the form on paper on the other. Log in, sign up, a new password, steps 1 and 3 of the setup. On a phone the picture is a strip and its line is not shown.
2. **An employee meets fog, before the question and after it.** The week is open, so a sunset there would say how the team is before anyone has answered. 10.2 keeps its own sky, which follows the answer.
3. **The owner reads the same picture as the operator:** the word, the score, five weeks as a ridge. The bars of the old chart are gone from every screen.
4. **The digest is for July, not June.** The weeks of June on 4.1 average 6.5 and those of July 7.4, so "June, 7.4, in line with last month" contradicted the product's own data. It now reads "up from 6.5 in June". This replaces the caption agreed at stage 12.

## D-46 - Horizon on the last 31 pages

**The user asked for the batch on 23 December 2026. The choices inside it were made while building; the user accepted them on 23 December 2026.** With it all 115 pages stand on Horizon.

1. **A page that sells or explains the promise opens with the sky** (the home of a logged-in person, 1.3, 1.5, 1.8). The sentence on the ground is one short sentence, because a long one climbs onto the sun and cannot be read at 360. The rest of the old lead opens the first section; no word was lost.
2. **A page people come to with a question has a strip of sky** (1.4, 1.7), and one they come to work on has none: settings, plans, legal, check-in setup, the feedback reference.
3. **Something broken is fog, not rain** (404, 500, maintenance). Rain says the team dips, and an error says nothing about the team.
4. **1.5 draws what the owner can and cannot see** as sky and ground, as 0.0 does, in place of the screenshot of the old dashboard. The picture moved above the five promises.
5. **Save on the check-in setup stands under Cadence**, the last thing a person sets, and not after two blocks about privacy (D-44: an action stands under what it acts on).
6. **The cookie banner stands over the real 0.0**, not over a home page of its own that nobody else sees.
7. **Twelve parts of the system are now worn by no screen:** Pulse card, Spark, Program card, Alert banner, State, Hero, Media, Icon slot, Error code, System block, and the patterns Closing CTA and Feature section (counted by `census.mjs`). Removed by D-48.
8. **One heading of an accepted page moved:** "Above the horizon" on 0.0 has the line height of a heading, 14px less at 360 and 23px at 1280, because 1.5 has two lines there. The computed-style diff finds nothing else on the 84 earlier pages.

Rejected: a sky on settings and plans, because there it would have to say how the team is on a page that is not about the team.

## D-47 - The switch rises and sets, and the select has a list of its own

**Asked by the user on 23 December 2026, on screen, and accepted the same day.**

1. **The sun of the switch stands in the middle, behind the hill.** On, it has risen; off, it has set and the land has lost its light. A press moves it between the two. Hover on a set sun lets it look over the hill; hover on a risen one puts out its rays. The word On or Off stays beside it, so colour and picture are never the only sign.
2. **The switch turns now.** `design/system/controls.js` answers for every `button[role="switch"]`. Before, it only showed a state.
3. **The answer type on 5.2 is a smaller field:** 44px high and text of 15px, in place of 52px and 13px.
4. **The open list wears the system** through `appearance: base-select`. The select stays native, so the keyboard, the screen reader and the phone keep working. A browser without this property shows the list of its own system.

Rejected: a list drawn in script, because it would have to rebuild the keyboard and the screen reader for two options.

## D-48 - Twelve parts leave the system

**Decided by the user on 23 December 2026.** After Horizon no screen wears them, and a rule nobody wears is a decision nobody made.

1. **Ten components:** Spark, Icon slot, Media slot, Error code, Alert banner, Pulse card, Program card, State block, System block, Hero. **Two patterns:** Closing CTA, Feature section. Their css, pages and rows are gone, with ten tokens only they read and the rules of other files that waited for them. 40 components and 6 patterns stay.
2. **What stands in their place:** a Stage for the read, a state, an alert and the top of a public page; a Ridge for the trend; a Program ground for a program.
3. **Rules U4, U5, U9 and U12 retire** with the components they name. Their numbers are not used again.
4. **The records of stages 07 to 12 keep their rows,** because they say what was true then.

Rejected: keeping the parts "for later", because git keeps them.

## D-49 - Audit round 3: what was fixed, and the first screens of a hard week

**The user accepted the recommendations of round 3 on 23 December 2026.** The findings are R67 to R103 in `design/kit/docs/audit-rounds.md`; the choices below were made while building, and the user accepted them the same day.

1. **The ridge has a floor.** The lowest number and its date always stand above the ground, and on a phone above the tab bar. A wide range is pressed, never cut.
2. **An open week keeps its past weeks** on 4.0, as on 4.1. Plain fog is left for "nothing here yet": the first week, no program, an error.
3. **4.0 opens with the word, 4.1 with the number.** The word stands beside the number on both.
4. **10.2 starts in fog** and takes the sky of the answer. 10.1 says the promise in two sentences with "Continue" under them; the five promises are one press below.
5. **Pages about no team stand at night:** log in, sign up, a new password, pricing, contact, help. A sunset there would say "steady" to a person whose team dips.
6. **One rule for a dialog:** the action named in the title is solid and stands first, the way out is an outline beside it, and "Close" stands in the head. A form keeps its actions in view.
7. **Deleting the account ends everything at once:** the plan, with no further charges, the access of the owner, and an open check-in.
8. **Reminders go on Thursday, to everyone.** A reminder only to those who have not answered would show who has.
9. **Each program asks its own questions** on 5.2. None asks about health or for a figure of money.
10. **The category filter is gone** while there are four programs. The pressable chip is worn by no screen now.
11. **On a phone the public bar has a Menu.** This replaces the choice of stage 10 to keep the links in the footer only.
12. **New pages, 11:** a dipping team on 4.1, 7.0, 9.0 and 9.2; the owner with access on 4.0 and 7.0, and revoking it; the first week, with and without invites; the plan on Free; the digest as a preview. The product is 126 pages.

Rejected: a link for the status address of 11.2, because the domain is not ours.

## D-50 - The switch is day and night

**Asked by the user on 23 December 2026, on screen.** It replaces point 1 of D-47: off, the switch had lost its light and read as disabled.

1. **On, the sun stands on the right. Off, the moon stands on the left, with stars.** Both are full colour and wear the same edge, so neither looks switched off for good. A press moves the disc behind the hill, and the moon becomes the sun on the way.
2. **Under the pointer it lives:** the stars twinkle, the rays turn, for as long as the pointer is there. This is the second loop of the product, after the skeleton. It reads `--dur-loop` and a new curve, `--ease-even`.
3. **At rest nothing moves,** because four switches that move for ever beside a text make it hard to read. A touch screen has no pointer, so there only the press moves. Less motion stops the loop.

## D-51 - The team list, the way in and out of the owner, the library inside setup

**Ordered by the user on 23 December 2026** (audit R21, R22, R23, R100, R101). The choices below were made while building, and the user accepted them the same day.

1. **Manage opens the person it stands beside.** Someone invited: resend, copy the join link, revoke. Someone active: copy the join link, remove from the team. Revoking and removing ask first, in the same dialog, and the list says what was done.
2. **The list names all 18 people,** and the share who took part stands above it, as the specification of 6.0 asks. "Regenerate code" moved from the dialog of one person to the join code, because it changes the code of everyone.
3. **"Active" means that a person has opened the invite, not that they answered.** It changes on Mondays, for everyone at once. A status that turned at the moment of opening would point at the person who had just answered. The list says so in two sentences.
4. **Removing a person keeps past answers in the team score.** They were never kept by name.
5. **The owner has no password.** The invite email opens one page of welcome, then 9.0. "Log out" stands in the bar of 9.0 and leads to a log in that asks for an email and sends a link. The bar says "Aggregate only" there, because "Owner view" stands in the line under it and the two did not fit at 360.
6. **"Browse programs" in setup opens a library of its own,** in the bar of the wizard, with "Back". A choice returns to 3.1, which confirms it.
7. **1.3 says under each field what is missing** and takes the focus to the first wrong one, the rule of D-39. Before, the browser said it in its own bubble.

Seven new pages. The product is 133 pages.

8. **A removed person leaves the number of paid seats from the next invoice.**

Open, for a lawyer before launch: a removed person cannot ask for their own past answers to be erased, because Brio cannot tell which are theirs, while the rules of the project say that an individual response must stay deletable (GDPR).

## D-52 - The last screens of the audit

**23 December 2026** (audit R24 to R30, R62). The user agreed to build them as the next batch, and accepted the choices below on 24 December 2026.

1. **The preview of a check-in is a page of its own.** It says "Preview, nothing is sent", its answers can be pressed, and its only button leads back to 5.2, or to 8.2 when it was opened there.
2. **A link asked for at sign up opens setup.** The one asked for at log in opens 4.0.
3. **3.2 and 6.0 say where the invite went,** under the field, and the person joins the list as Invited. A wrong address is told in the same place.
4. **Free shows the score of the last check-in and no trend.** The comparison with last week is a part of the trend, so it is not shown either. A payment that fails and is given up leads to this dashboard.
5. **"Unsubscribe" stops the monthly digest at once** and says so. The same page turns it on again. The dashboard stays open to the owner. In the preview for the operator the two links of the letter are plain text, because these settings belong to the owner.
6. **The plan chosen on the price page is named at sign up.** The account still starts on Free, and nothing is charged there.
7. **Leaving 10.1 opens "You can close this tab".** Nothing is recorded, no one is told, and there is a way back while the check-in is open.

Seven new pages. The product is 140 pages, and no row of the audit waits for a screen.

## D-53 - The story of the week in iPhone Safari

**24 December 2026**, seen in the iPhone simulator (iOS 27.2, Mobile Safari). The strip under the floating bar was white at random while the picture of the story was pinned. The stage had no ground of its own, so the white of the page showed through. The stage now has the ground of its nearest hill, `--sky-near`, and the strip was dark in 6 swipes out of 6.

Tried and dropped: thin strips at the edges, a cover layer, steps that do not catch a tap, a ground on `html`. None held in every swipe.

Seen in the same pass, nothing to fix: twelve main screens at the top, the keyboard over the form of 2.1, the open list of 5.2. Not seen: a real iPhone, the dark theme.

## D-54 - The home page moves

**24 December 2026.** The user asked for GSAP on 0.0, for the words and the blocks, chose from four ideas, saw a trial and accepted it.

1. **What moves.** The letters of "not who said it." fall behind the hills. The fog takes "Only fog." and gives back "The fog lifts."; the wind brings "You see the weather turn." The example of a read, the programs and the plans come up from behind a hill line. At the end the letters of "Look up on Friday." and the sun come up from behind the hills, a star falls about every six seconds while the end is on the screen, and a letter lifts under the pointer.
2. **An exception to the three jobs of `motion.md`, for 0.0 only.** This motion tells the promise of the product. It follows the scroll, so it has no duration of its own to match a token. Every other screen keeps the three jobs, and loads no GSAP.
3. **Less motion: nothing runs,** and no letter is split. The two headings keep their whole text for a screen reader.
4. **GSAP 3.15.1 lies in `design/system/vendor/`,** with ScrollTrigger and SplitText, 126 KB. Its licence costs nothing, commercial use included (https://gsap.com/standard-license).
5. **The stars of every night sky stand at random.** The noise in `sky.js` repeated on whole numbers and put them in rows.

## D-55 - The repairs of the audit of 29 December 2026

**29 December 2026.** A full audit found 39 things, 30 that get in the way and 9 details; none harms a person or data. The user accepted the repairs and all eight recommendations. They amend D-49 and D-52 where they differ.

1. **The coloured prototype never leads to the grey one.** The link "Grey original" left the panel. The grey screens keep their own section on the hub.
2. **The state goes with the person.** A tab, a way back and a link of the settings lead to the page of the same week, plan, program and owner, not to the main state. The page that shows a state sets it; `design/_nav.js` keeps it for the session.
3. **Starter is sold only to a company on Free.** On a paid plan 7.0 and 7.1 say that the owner dashboard is included, and the button is "Send invite".
4. **Free to Growth is paid at once on 7.2,** like Free to Starter. A move between paid plans still waits for the next paid month.
5. **7.2 returns to the page it was opened from,** paid or refused. Only from 7.1 does paying send an invite. There is a seat for every person on the team.
6. **The library is no paid benefit.** Every plan runs one program at a time and may choose any of the four. Starter and Growth add trends and the owner dashboard. Rejected: closing three programs on Free, since every screen of the setup already lets a new company choose.
7. **One to three questions on every plan.**
8. **A screen that says nothing about the week stands under the night:** 6.0 and 6.1, `share-owner-access`, `share-owner-revoke`, `invite-owner-sent`. Sunset there said "steady" to a team that dips.
9. **"Took part" stays as the heading** over the share of the team, and the dictionary follows.
10. **Pictures no page shows are deleted;** git keeps them. The prompts of the old photographs stay in `design/visuals/README.md`.

**Left as it is:** a payment given up on 7.3 leads to 4.0, as D-52 says.

## D-56 - The buttons that answered nothing, and the way down from Growth

**29 December 2026.** The audit left five buttons without an answer and Growth without a way down. The user asked to draw them. Twelve new pages; the product is 152.

1. **A name is saved in place.** "Save" wakes when the name has changed, and "Saved." stands under the field.
2. **A new email waits for its link.** The old one logs in until then, and the change can be sent again or taken back.
3. **A password is changed by the link of 2.4,** sent to the current email. Rejected: a dialog with the old and the new password, because a person who logs in with a link may have none, and 2.4 already sets one.
4. **"Regenerate code" asks first,** because the old code and link stop at once. Nobody leaves the team, and an invite sent by email keeps working.
5. **"Download" gives a PDF.** The one in the prototype says that it is a sample.
6. **Growth has pages of its own,** not the page of Starter changed by the script. A move down to Starter or to Free follows D-41: it starts with the next paid month, is never refused, and can be taken back.
7. **"Resend" on 2.2 and 2.4 says where the link went.** It answered nothing either, and the audit had missed it.

**Not decided then:** what a team of more than 50 pays on Starter. Answered in D-57.

## D-57 - Fifty seats after Growth, and a header with no hole above it

**30 December 2026.** Two decisions of the user.

1. **A team of more than 50 that moves from Growth to Starter pays for 50 seats,** the people the plan covers. New check-ins stop until the roster has 50 people or fewer (D-41), so a charge for everyone would sell what does not work. Rejected: a charge for every person on the team.
2. **A screen with no sky starts close to its bar.** `--space-8`, 56 to 112px, is the air between two parts of a page. It also stood above the first header, where there is no part, and between a header and what it names. Both now take `--space-7`, 40px, the step a part already takes under a sky. The rule is one, in `design/system/layout.css`; 49 pages moved. Between two parts of a page nothing changed.

## D-58 - The parts of a page with no sky stand closer

**30 December 2026.** The user accepted it after D-57. Next to a header 40px under its bar, 96px between two parts looked like a hole. On a page that starts with a header and not with a sky, the parts and the end of the page take a new token, `--space-part`, 48 to 64px. A page under a sky keeps `--space-8`: there the space separates large scenes. Rejected: a smaller `--space-8` for every page, because it would also press the home page and the dashboards.

## D-59 - The repairs of the audit of 31 December 2026

**31 December 2026.** The second full audit found 31 things, 19 that get in the way and 12 details; none harms a person or data. The user accepted the repairs and all four recommendations.

1. **One rule for a team that outgrows its plan.** A team that passes 50 on Starter follows D-41 and D-57: an open check-in runs to its end, and no new one starts until the team is 50 or fewer or the plan is Growth. 8.1 promised that check-ins keep running. Rejected: letting them run while Brio only suggests Growth, because the same team would then be stopped after Growth and not before it.
2. **An old link has a way on, and no new page.** An owner invite older than 7 days leads to `login-owner.html`, where a new link is asked for. A link for a new email older than 15 minutes leads back to 8.4, and the old email stays valid. Both are "no screen" rows in `behaviour.md`. Rejected: two more pages.
3. **The prototype shows one program at work, Steady Weeks.** The wizard and 5.2 accept any of the four, and what follows does not change. This amends D-55.2, which promised that the program travels too. Rejected: drawing three more programs on 4.0, 4.1, 5.0 and 5.1.
4. **What a person has done survives.** The address typed for the owner, the seats paid for, a changed email, a removed teammate and the plan stay after a reload, after logging out and in, and after the button Back of the browser. Only a guest on 0.0, a new account and an employee start from nothing.
5. **After a cycle with fewer than 5 answers no page shows a share of the team.** 6.0 says why.
6. **Closed rows and the journal of stage 12 live in `design/kit/docs/history.md`.** The contract for dressing grey screens gave way to a contract of a screen, a quarter of its length.
7. **Eleven classes no screen wore and three pictures no page showed are deleted;** git keeps them.
8. **`contract.mjs` guards the promise of privacy:** a live count, a score from fewer than 5, a check-in with no disclosure before it. It also reads the words the voice forbids, the solid buttons, the page behind a dialog and the registers of a new page.
