# UI and Visual, critique log (stage 07, steps 6 and 7)

*Three instruments. `/impeccable`'s mechanical detector over every file, Codex read only over the text of the files, and my own pass in the browser at 360 and 1280. Codex owns the class that is invisible on screen and fatal later: **a screen assembled past the kit**, and its softer form, the context override that looks like a tidy adjustment and is actually an undeclared variant. Sets were taken independently and merged afterwards; every finding was verified in the current file before anything was touched.*

---

## The merged table

| # | Class | Where | What | Who found | Verdict |
|---|---|---|---|---|---|
| 1 | Screen assembled past the kit | all 24 coloured screens | None. No `style` attribute and no `<style>` block on any product screen | Codex + Claude | Clean, confirmed twice |
| 2 | Modifier with no base declaration | `design/signup.html` | `.wf-auth-grid`, `.wf-auth-brand`, `.wf-auth-proof` were used in markup and declared nowhere, so the sign-up screen had no split layout at all | Claude | **Fixed.** Ported into the kit, with the brand panel disappearing under 760px so signing up stays one fast column |
| 3 | Two names for one thing | `design/index.html`, kit | The media slot's tall modifier is `.shot` in the wireframes and I had declared `.tall`. The screen used a class that did not exist | Claude | **Fixed.** The kit takes the wireframe's own modifier names, because the markup belongs to `wireframes/` and a second name for the same thing is drift, not a variant |
| 4 | Context override that is really a variant | `kit.css`, the app bar | `.wf-appbar-inner .wf-btn { padding; min-height: 0 }` bent the button from a context: a smaller button nobody had named | Codex + Claude | **Fixed.** Declared as `.wf-btn.compact` and used in the shell markup. Recorded in the inventory's Button row |
| 5 | Context override that is really a variant | `kit.css`, the proof disclosure | `.wf-see .see-body .wf-pulse` changes the pulse card's radius and padding | Codex | **Fixed by naming it.** It stays a contextual selector, because the markup belongs to `wireframes/` and a copy may not add a class, but it is now declared as the pulse card's *embedded* variant, with the reason in the file and a row in the inventory |
| 6 | Value past a variable | `kit.css`, the cross icon | `top: 2px` written as a literal | Codex | **Fixed.** `--space-hair`, the smallest optical nudge |
| 7 | Value past a variable | `kit.css`, the program grid | `minmax(240px, 1fr)` written as a literal | Codex | **Fixed.** `--size-progcard` |
| 8 | Inventory against the kit | `inventory.md`, Form | Form was listed as a level 3 component and the kit has no `form` rule to match it | Codex | **Fixed in the inventory, not the kit.** A form here is a stack of fields plus one action and owns no values. Adding a rule to satisfy a table would be the tail wagging the dog |
| 9 | Inventory against the kit | `inventory.md` | Split auth, and seven layout helpers (`.pg-facets`, `.pg-grid`, `.wf-contact`, `.wf-grid3`, `.wf-grid4`, `.wf-tags`, `.wf-cta-final`) existed in the kit and in no list | Codex | **Fixed.** Split auth is a level 3 organism; the helpers get their own section, because a selector in the kit that appears in no list is a decision nobody made |
| 10 | Doubled icon | `design/signup.html` | The proof rows drew two icons: the markup's icon slot and a second one from my own rule | Claude, in the browser | **Fixed.** The rule fills the slot the markup already has instead of drawing beside it |
| 11 | Style on a stand | `design/overview.html` | Ten inline style attributes on the hub | Claude | **Fixed.** They became classes. A stand may carry a `<style>` block; it may not carry styles scattered through its markup |
| 12 | Style on a stand | `design/kit/kit.html` | Sixteen inline nudges mixed in with the exhibits | Claude | **Fixed.** The nudges became classes; the exhibits stayed, and the spacing exhibit now reads `var(--space-N)` so the showcase demonstrates the tokens rather than restating their values |
| 13 | Structural drift | all 24 pairs against `wireframes/` | None | Codex + Claude | Clean. Text, markup and states match; only styling differs |
| 14 | Three records disagreeing | `DESIGN.md`, `kit.css`, `kit.html` | None. Palette, radii, spacing, type sizes and component padding agree everywhere all three name them | Codex | Clean |
| 15 | Contrast below AA | every text node on 19 screens, measured against its resolved background | None | Claude, in the browser | Clean |
| 16 | Breaks at 360 | 19 screens at 360 and 1280 | None. No horizontal scroll, no broken image, one h1 each | Claude, measured | Clean |

## Where I disagreed with Codex, and why

The rule says a disagreement is not put to a vote. The user delegated these decisions to me, so here they are, decided and recorded.

| Codex said | I decided | Why |
|---|---|---|
| Eight context overrides in `kit.css` are undeclared variants | Two of them were (rows 4 and 5). The other six stay | `.wf-alert .wf-btn { flex }`, `.wf-copy .wf-input { flex }`, `.wf-see .see-body .wf-card { margin-bottom: 0 }`, the two sibling-margin rules and the mobile badge margin change **arrangement**, not identity: no colour, no type, no radius, no size. A component's identity is what a variant is for; where a thing sits is what composition is for. Folding every layout relationship into a modifier class would need markup changes on screens whose markup belongs to `wireframes/` |
| Three identical `.wf-btns` margin rules, one per container | Folded into one rule with three selectors | Codex flagged them separately and was right that three patches is a smell. The fix is one declaration, not three modifiers |
| The `compact` class on the shell CTA is structural drift against the wireframe | Not drift | The app bar in a coloured copy is static markup replacing `BRIO_WF.render()`, which is an allowed difference by the stage 06 contract, and the class sits inside it. The screen body, which is what the drift rule protects, is byte-comparable and was verified as such. The alternative Codex's reading implies is worse: keep bending the button from a context so the class never appears |

## Attribute divergences, decided

*Written at step 1, resolved at step 6, and the reasoning is in `design/concept/docs/concept.md` rather than only here.*

| Attribute | The mockup said | Decided |
|---|---|---|
| **A5**, personable and human, technique "real photography of real small teams" | No photograph reached the operator or employee interior, only the public surfaces and the sign-up panel | **Amend the attribute.** A peer does not hang photographs of strangers in the room where you report a hard week. Photography carries A5 where the product is explained; inside, the human register is wording, type scale and the soft accent |
| **A1**, calm and plain, technique "light, airy split sections" | The operator screen is deliberately dense, layout direction 02 | **Amend the attribute** to "light and unhurried at any density". What makes a screen non-clinical is tone and hierarchy, not empty space, and D-15 already accepted the density with a constraint |

Neither amendment touches what an attribute claims, only the technique line that said how it would be carried.

## Accepted, with the reason stated

| What | Why it stands |
|---|---|
| `overused-font: Inter`, 29 files | The pair is the user's decision, taken at stage 06 with the alternative recorded |
| Stand pages use a heading scale off the product ramp | Declared in `DESIGN.md` under "Documentation chrome is not the product". A document that reads like the product it documents is harder to read as a document |
| The detector reports "34 em-dashes" in `kit.html` | **Withdrawn at verification.** The file contains zero U+2014; the detector is counting plain hyphens. Recorded rather than silently ignored |
| Six kit classes are used by no screen in the sample | Expected and correct: the system block, the document switch, the pill and the chip row belong to screens that are still grey. The kit knows the whole product; the sample colours part of it |

---

# Design System, verification log (stage 09, step 6)

*Four sets, taken independently and in full before any merge. Codex read only (`codex exec --sandbox read-only`, stdin closed) over the file classes of the pack's taxonomy; a reader subagent with a clean context, asked the question of the next stage (assemble 7.1 Invite owner + upgrade from the system) and forbidden this log, the backlog and the chat; my own pass in the browser over the three classes that need one (desync, a state that moves the layout, legend format); and `/impeccable audit` over the four pages this stage added. Deduplication after all four were in. Status on every row; "withdrawn at verification" carries its reason.*

## First pass, the merged table

| # | Class | Where | What is wrong | How to fix | Found by | Verification |
|---|---|---|---|---|---|---|
| V1 | Documentation lies | `inventory.md` 263 to 270, the hub inventory, `patterns.html` cards, the pattern pages | The "In colour" column says "3 screens" and lists 11 pages: the number counts IA nodes, the list counts pages, and nothing says so. And 7.0 (`share-owner`) wears Page header and Action pair since step 5 and is missing from both counts | Write "N screens (M pages)", add 7.0 to Page header (4 screens) and Action pair (5 screens) on every surface that carries the count | Codex (counts), Claude (7.0 missing) | Confirmed. Codex read the number as wrong; it is a different unit, unnamed. Both halves are real |
| V2 | Documentation lies | `patterns.html` Candidates, `read-card.html` | Decision card and owner pulse with a metric are still "on two screens"; since step 5 they stand on three (S9, S10) and are held as candidates by the user's decision | Say three screens, name 7.0, and the reason they wait: stage 12 proves them in colour | reader (could not understand 3), Claude | Confirmed |
| V3 | Documentation lies | `architecture.md` and `architecture.html`, The holding pen | Names `.wf-pending` as a one-off to watch in `oneoff.css`; `.wf-pending` is not in the system at all, it lives only in the grey wireframes | Name `.wf-saved` alone as the watched one-off in the pen, and `.wf-pending` with the grey-only one-offs (V4) | Claude | Confirmed: `grep wf-pending design/system/` is empty |
| V4 | Could not understand, understood wrongly | `architecture.html` The holding pen, `why.html` How to grow it | About 25 one-offs live only in the grey corpus (`inventory.md`, "One-off, not going into the kit"), among them `.wf-plans` and `.wf-plan` on pricing. No page a builder reads shows them, so the reader decided the 7.1 plan card is a first occurrence and belongs in `oneoff.css`, while it is the second screen of the pricing plan card and by the kit's rule a component | Show the grey-only one-offs on `architecture.html` beside the pen, with the rule: a second screen makes it a component | reader | Confirmed. The decision the reader would take is the wrong one, and the page the reader was sent to is the reason |
| V5 | Could not understand | `chip.html` against `wireframes/invite-owner.html`, 7 other grey screens | The grey screens use `.wf-tag` (Chip) for non-interactive labels ("Current", "Your upgrade"); the Chip page forbids exactly that and sends labels to the Status pill, whose words are limited to the four of the voice dictionary. System and frozen markup disagree | A backlog row for stage 12: either the Status pill gets the plan words through the voice pass, or the Chip gets a named label variant | reader | Confirmed: `.wf-tag` on 9 grey screens, the anti rule on `chip.html` |
| V6 | Could not understand | `why.html` How to use it | How a coloured copy takes its shell (the markup on `shell.html`, the design-only panel, the scripts, links into `../wireframes/`) is written nowhere a builder is sent | One paragraph in How to use it, door one, pointing at `shell.html` and naming the recipe | reader | Confirmed |
| V7 | Could not understand | `architecture.md` Contribution to the system | "A screen carries no style" does not say it binds the coloured copies in `design/` and not the frozen grey wireframes, which carry inline styles by the stage 04 contract | One clause in the row "Anything else on a screen" | reader | Confirmed |
| V8 | Accessibility | `components/app-footer.css`, every coloured operator screen | App footer links are 20px tall at 360 (Privacy 46x20, Help 28x20): below the 44px touch target the rest of the system keeps | A minimum height on the footer link from the touch primitive; a change of look on every operator screen, so the user decides | impeccable audit | Confirmed by measurement on 7.0 at 360 |
| V9 | Accessibility | `components/tabbar.css` | Tab bar items measure 90x43 at 360, one pixel under 44 | Minimum height from the touch primitive | impeccable audit | Confirmed |
| V10 | Accessibility | `design/share-owner.html` (markup from the frozen grey 7.0) | Three of the four sections are titled by `.wf-card-h` divs, not headings; the two lists are divs, not lists. A screen reader hears one h2 for four sections | Backlog row for stage 12 with the voice and markup pass; the grey original is frozen | impeccable audit | Confirmed: headings on the page are h1 and one h2 |
| V11 | Readability, stand only | `design/kit/_page.css` `.kit-p` | `max-width: 72ch` in Inter renders about 95 characters a line; 14 paragraphs on `why.html`, 9 on `patterns.html`, 3 on `cannot.html` | Narrow `.kit-p` to a measure near 70 characters | impeccable audit | Confirmed. Stand chrome, not product |
| V12 | Page format, stand only | 40 component and pattern pages at 360 | The Technical table scrolls sideways with no cue, so the second column reads as cut off | Stack the two-column Technical table under 520px in `_page.css` | Claude (step 5) | Confirmed. Stand chrome |
| V13 | Page format | `privacy-strip.html`, `checkbox.html`, `select.html` legends | Legend rows name "a inside", `accent-color`, `background-image`, `padding-right`: a zone or a property instead of a selector | Name the selector. But the pack allows exactly one touch to the five stage 08 blocks, the Constraints sub-block, so this is the user's call | Claude | Confirmed; fix is gated by the stage contract |
| W1 | Could not understand | privacy strip wording | Reader could not check whether "Your owner sees aggregate only, never individual data" satisfies the strip rule | none | reader | **Withdrawn at verification.** The answer is P2 of `voice/docs/voice.md`, outside the set the reader was given |
| W2 | Could not understand | `card.html` | Whether the 7.1 form card needs an h2 | none | reader | **Withdrawn at verification.** The rule counts the things a card says; a form is one |
| W3 | Could not understand | `form-stack.html` | Whether a helper line inside the form is Form stack | none | reader | **Withdrawn at verification.** Covered by Action pair, `.wf-btns + .wf-micro`, which the reader found and cited in list 2 |
| W4 | Could not understand | `field.html` | How the error text hides by default | none | reader | **Withdrawn at verification.** Each state is its own page in this product (`CLAUDE.md`, Wireframes); nothing hides |
| W5 | Screen with its own style | `design/overview.html` 12, 181 | A `<style>` block and an inline style | none at this stage | Codex | **Withdrawn at verification.** Present since stage 07 (in commit 9e6bc0a), and the page is the coverage hub, not a product screen; the class asks for styles that appeared at this stage |
| W6 | Desync | `radio.html` | The first instance on the page has a blue boundary; no product radio does | none | Claude | **Withdrawn at verification.** The anatomy shows the checked state first; same css, same `index.css` |
| W7 | Nested cards, undersized text, low contrast, overused font, kicker | `share-owner.html`, `patterns.html` (detector) | | none | impeccable audit | **Withdrawn at verification.** Nested cards on 7.0 are S6 and S7 already in the backlog; on `patterns.html` they are the stand's own demo frames; small text and low contrast are the roadmap sidebar; the font and the eyebrow are system decisions taken at stage 06 |
| W8 | Layout, stand only | `design/kit/_page.css` `.kp`, every stand page at 1280 | The stand panel is sticky with `max-height: 100vh` and `align-self: start`, so when its content is shorter than the window its ground stops mid screen | `height: 100vh` on desktop, `height: auto` under 900px | Claude (noted at step 2) | **First withdrawn, then reinstated.** The first check measured the roadmap sidebar of a product page (`position: fixed`, full height) instead of the stand panel; a viewport screenshot of `pixel-proof.html` at 1280 showed the stand panel ending at 670 of 900px. Confirmed and fixed after the second pass |

**Clean, checked and nothing found.** Codex: state without a theme pair (every role and state token has both themes), snapshot without a difference, state snapshot diverged from code, declared list without idle control, state as a value, focus, page format (five blocks on every component page), pattern with its own styles, pattern without a screen, usage rule without a source, broken usage rule on 7.0, component or token without a page, cascade order, state overridden from above, mixed folders, the new step 5 screen, frozen folder. Claude in the browser: desync, 33 components on their page against the product at 1280, every one matches (4 have no coloured instance yet: error code, document switch, system block, tab bar); a state that moves the layout, 1081 controls hovered across 25 product pages and 57 stand pages, none changed its size, border or the position of its neighbour.

**The reader's list 2, against what was meant.** 26 decisions; 24 match the intent. Item 19 (a plan card is a first occurrence, so `oneoff.css`) is wrong for the reason in V4. Item 26 (do not carry `.wf-tag` across) is the open question of V5, not a mistake.

## Second pass, Codex over the files the fixes touched

Fixed by the user's go-ahead, "as recommended": V1, V2, V3, V4, V6, V7, V8, V9, V11, V12 in the files; V5 and V10 written into `backlog.md` and onto `why.html#backlog` for stage 12; V13 left, the stage contract allows one touch to the five stage 08 blocks. V8 and V9 changed the look, measured on all 25 coloured pages against a capture taken before: the App footer keeps its height (61px) with its links grown from 20 to 44px, and the Tab bar grows from 43.6 to 45px at 360. Nothing else moved.

| # | Class | Where | What is wrong | Found by | Verification |
|---|---|---|---|---|---|
| R1 | Documentation lies | `inventory.md` atoms heading, `architecture.md` and `architecture.html` levels table | Atoms still 16 after the Cannot line made 17 | Codex | Confirmed, fixed. The stage 08 step 2 table ("Rows in the inventory 37") states its own time and stays as history |
| R2 | Documentation lies | `page-header.html`, `action-pair.html`, Technical | "3 in colour" and "4 in colour" beside the corrected 4 and 5 | Codex | Confirmed, fixed |
| R3 | Documentation lies | `patterns.html` | Heading "waiting for a third screen" over two rows that have three | Codex | Confirmed, fixed: "waiting for a third screen or for colour" |
| R4 | Documentation lies | `inventory.md` 149 | `.wf-cannot` still listed as a one-off | Codex | **Withdrawn at verification.** Removed at step 5; the line no longer holds it |
| R5 | Documentation lies | `inventory.md` 149 against 157 | `.wf-contact` listed as a one-off and, below, as a layout helper in `layout.css` | Codex | Confirmed, fixed: removed from the one-off list, with the reason written |
| R6 | Mixed folders | `design/kit/_page.css` | Stand css names product classes (`.kit-scene .wf-screen`, `.kit-card .mini .wf-screen`) | Codex | **Withdrawn at verification.** Every such selector is scoped by a `.kit-*` stand container and only sizes the demo frame; no product page loads `_page.css`, and the desync pass found every component identical to the product |

Clean in the second pass: state as a value, focus and states overridden from above in the two component files, raw values that should be tokens, broken links and anchors, em dash, `backlog.md` against `why.html`. A third look after R1 to R5: 57 stand pages in both widths and both themes with no problem, 1087 controls hovered with no layout shift, `wireframes/` untouched.

## The contract of the stage, row by row

*The third instrument. Both passes above read what exists; a step that never happened is in no file. Each line of "Done when", the entry and exit and the gates of the pack, answered: done, not done, or skipped on purpose with the reason.*

| Contract line | Answer |
|---|---|
| Constraints sub-block on every component a usage rule names; the five stage 08 blocks untouched | Done: 12 pages carry Constraints; Codex found every page with its five blocks |
| Entry checked: the system arrived whole from stage 08 | Done at the gate |
| Counting on the grey corpus, proof on the coloured sample, both numbers named apart | Done: "N grey screens, M in colour" on every pattern surface |
| `patterns/` holds only patterns with three named screens; candidates listed | **Not done at first, then closed at the close.** `patterns/page-header.css` was left with no rule when D-26 moved its rule into `base.css`, against "no empty files". By the user's decision the file and its `@import` were removed; the Page header stays a pattern with its page and registry row, carried by base type |
| No colour or visual decision in a pattern file; pattern imports after components | Done |
| Usage rules with a source on every row, page rebuilt, one main action rule restated in system classes | Done: U1 to U12, U2 is the one main action rule |
| The step 5 screen walked through the usage rules by name | Done: 12 of 12 hold |
| Every pattern used where it can be; coloured screens moved with no pixel change; pairs in both widths | Done: 46 of 48 identical, 2 named (D-25); no pattern without a coloured instance |
| `patterns.html` with the rule of choice, cards and candidates; a page per pattern | Done |
| `why.html` with the attributes, the plate, `references.md`, the lineage, four doors with the fourth named, the growth rule and the backlog | Done |
| `references.md` read and used | Done: its table is on `why.html` |
| The contribution rule in four places | Done at step 4 |
| The next product page built from the system, chosen by the user from candidates | Done: 7.0 Share with owner, the regular branch |
| IA updated if the screen came from a reserve branch | Skipped on purpose: the regular branch, the node exists |
| The screen flat in `design/`, on `index.css`, with the panel, registered, on the coverage map; no `examples/` | Done |
| A grey pair exists for a regular-branch screen | Done: `wireframes/share-owner.html` |
| The screen built purely from the system, no component added on the way | Done with a note: the gaps went to the backlog first; seven were closed in the system afterwards by the user's decision (D-26), one of them a component, and the screen was not edited for any of them |
| `sitemap.md` label removed | Skipped on purpose: 7.0 is an MVP node with no "later" label |
| Backlog filled with level and priority | Done: 30 rows |
| Every md visible in a browser | Done: `architecture.md`, `inventory.md`, `backlog.md` each on its page |
| Stage 09 section on `pixel-proof.html` | Done |
| `/impeccable audit` run, verified, fixed, second pass | Done: 17/20 before the fixes |
| No moves, no `design-system/`, no `git mv` | Done |
| `wireframes/` unchanged | Done: `git status` empty for the folder |
| Closing ritual, README status, README section, `/_nav.js` with System guide done and the group still wip, route from the root in two or three clicks | Done after the user's go-ahead: root `index.html` to `why.html` to a component page is two clicks |
| The group in the roadmap shows a counter "2/4" | **Skipped on purpose, by the user's decision.** The root renderer has no counters; adding one changes the render of every page for one number, and open stages already carry WIP |

---

# Animation, verification log (stage 11, step 6)

*22 December 2026. Five sets, each taken in full before the merge: Codex (read-only, source), Claude in the browser, the reader with a clean context, the computed style of 25 coloured screens and the stand at 360 and 1280px, and `/impeccable audit`. Codex and the reader did not see the other sets. The first start of Codex failed on a missing shell command and was repeated. Nothing is fixed before the user's decision.*

## First pass, the merged table

| # | Class | Where | What is wrong | Proposed | Found by | Verification |
|---|---|---|---|---|---|---|
| A1 | State that harms | `button.css` 23 | The border of a solid Button turns grey under the pointer: `button.wf-btn:hover` outweighs `.wf-btn.solid`. `button.html` and `motion.md` say nothing moves | The border keeps `--line-action` on hover | reader | Confirmed in the browser, both themes: light `rgb(52,111,236)` to `rgb(91,97,113)`. Older than the stage, visible as motion since step 3 |
| A2 | Focus against motion | `dialog.html`, live example | Tab leaves the open dialog for the page behind it, while the page says the focus is kept inside. `aria-modal` is missing there too | The example makes the page behind `inert`; the rule and the markup to copy say so | Claude, reader | Confirmed: the first Tab after "Keep running" leaves |
| A3 | Wrong count | `motion.md` "Screen by screen", `security-privacy` | The row promises a Proof disclosure; the grey page uses the same class on a plain panel that does not open | Row corrected; the shared class name goes to the backlog for stage 12 | Claude | Confirmed: `<details class="wf-see">` stands on one page of 99. `inventory.md` and `disclosure.css` say 4, because `.wf-see-row` was counted too |
| A4 | Could not understand | `motion.md` | Whether a coloured page opens its dialog in place or stays a link to the state page, and where the script lives | Needs the user, see below | reader | Confirmed: no file answers it |
| A5 | Could not understand | `motion.md` | Whether stage 12 builds "Copied" on 3.2, whose grey page has no such state | One sentence: the state belongs to the component, a screen shows it at rest | reader | Confirmed |
| A6 | Contradiction | `motion.md` 120 and 373, `motion.html` | 25 components stand still in one place, 22 in another | The second list gets its three missing rows | reader | Confirmed |
| A7 | Contradiction | `why.html` 63, `backlog.md` 73, `README.md` 65 | Still say that motion tokens do not exist | Closed with the date | reader, Codex | Confirmed |
| A8 | Contradiction | `switch.html` 30, `status.html` 28 and 30 | "The product has no toggle switch", "not interactive"; settings has four, and `status.css` styles them | Both pages name the case and point to M1 | reader | Confirmed |
| A9 | Contradiction | `copy-field.html`, `dialog.html`, Markup to copy | The markup omits `aria-live`; the button order of the end dialog differs from the wireframe | Markup and order follow the component and the wireframe | reader | Confirmed |
| A10 | Documentation lies | Button, Checkbox, Disclosure, Input, Radio, Switch pages | The caption under the snapshots names a script that is not in the repository | Points to `design/kit/tools/states.mjs` | Claude | Confirmed: 6 pages |
| A11 | Contradiction | `motion.md` 301 and 329 | 59 stand pages and 58 | The second says it was counted before `motion.html` existed | Codex | Confirmed: both are true for their time |
| W1 | Literal past a token | `dialog.css` 38 | `visibility 0s` | none | Codex | **Withdrawn at verification.** `0s` is no duration; the wait beside it reads the token |
| W2 | Contradiction | `README.md` 54, `_nav.js` 63 | In progress against `done: true` | none | Codex | **Withdrawn at verification.** The page is finished from step 2 and the stage closes at step 6, by the rule of the pipeline; the close makes them agree |
| W3 | Contradiction | `inventory.md` 19 and 206 | 37 and 38 components | none | Codex | **Withdrawn at verification.** The table states its own time, withdrawn for the same reason at stage 09 (R1) |
| W4 | Copy | `motion.html`, three stand pages (detector) | Short rebuttal sentences; "em dashes" | none | impeccable audit | **Withdrawn at verification.** The dashes are the names of css variables, no em dash is on the pages; the sentences are the notes of the stand |
| W5 | Could not understand | `motion.md` | What M1 and M2 contain | none | reader | **Withdrawn at verification.** They are in `backlog.md`, outside the set the reader was given |

**Clean.** Computed style: every role has one number (all answers 150ms and one curve, the dialog 320ms in and 220ms out, the disclosure text 220ms, the loop 1.6s); nothing over 1ms under reduced motion except the roadmap rail; no horizontal scroll at rest, and none during the motion of Dialog, Disclosure, Copy field and Chip at 360 and 1280. Codex: motion without a job, a done row without code, motion of a state that does not exist, expensive properties, a loop left on, motion in a screen file, a component without a verdict, a token without a reader, a spring, a reference without a job, broken links, `CLAUDE.md`, `wireframes/`.

**`/impeccable audit`, 17 of 20.** Accessibility 3 (A2), performance 4, theming 4, responsive 3 (the Chip is 24px high, already R6 in the backlog), integrity 3 (A1).

**The reader's list 2, against what was meant.** It matches on the jobs, durations, curves, reduced motion and the ban in a screen file. It avoided two traps by itself: `.wf-switch` for the On / Off, and `.on` on the email row of 3.2. Its default for A4, two documents and links, is a guess and not a reading.

## Second pass, over the files the fixes touched

Fixed by the user's decision of 22 December 2026: A1 to A11, and on A4 a coloured screen and its dialog stay two documents. The checks ran again in full: computed style of 25 coloured pages against the capture taken before the stage, the one named difference (the lower corners of the open disclosure); 1475 frames at 59 widths, 0 defects; 0 movements over 1ms under reduced motion; 29 of 29 states arrive the same way with less motion; no stand page scrolls sideways or raises an error.

| # | Class | Where | What is wrong | Found by | Verification |
|---|---|---|---|---|---|
| B1 | Contradiction | `motion.md` 158, `motion.html` | "All four links happen inside one document" beside the rule that a dialog is a document of its own | Codex | Confirmed, fixed: the movement is inside one document, the prototype joins two |
| B2 | A4 not fixed | `team-roster-manage.html` 86 | The overlay stands in the coloured screen | Codex | **Withdrawn at verification.** That page is the second document: its dialog stands open, as in its grey original |
| B3 | Broken link | `shell.html` | Links of the sample shell do not resolve from `design/kit/` | Claude, link check | **Withdrawn at verification.** It is the markup of a screen shown for copying, with the paths of a screen, unchanged since stage 10 |

## The contract of the stage, row by row

*The third instrument. The sets above read what exists; a step that never happened is in no file.*

| Contract line | Answer |
|---|---|
| Entry checked before step 1 | Done: every named file was there |
| Census before the inventory, from the source and from the browser, with the counts | Done: 1 duration and 1 curve before the stage, 0 expensive properties |
| "Screen by screen" covers every screen, a still one says why | Done: 99 rows, 8 of them with no motion |
| Inventory over the whole product, from both corpora, one of three jobs on each row | Done: 26 moments |
| Every moment has a state; the missing ones ordered or in the backlog | Done: three ordered by the user, two in the backlog (M1, M2) |
| Three durations, a fourth only by decision | Done: the fourth is the loop, decided at step 1 |
| Three curves, no spring | Done |
| References on named moments only, three at most, no duration taken, a visible place | Done with a note: MotionSites had no free prompts left, so by the user's decision the references are live benchmark pages only. Two of the three were read in the css and not seen playing |
| No theme pair for a motion token, said aloud | Done |
| No literal in a component or pattern; no `transition: all` | Done, `tools/motion.mjs` and grep |
| Only `transform` and `opacity` move | **Not as written, by the user's decision:** the colour of ink, fill and border moves too. It does not touch the layout |
| No motion in `design/*.html` | Done: 0 |
| One role, one duration, by the grouped table | Done |
| Both viewports, 360 measured, scroll in the middle of a movement | Done for the four components that change place or size on a press |
| Reduced motion on every element, loops still, no state lost | Done: 0 over 1ms in the product. The roadmap rail keeps 150ms of colour and is named as outside the product |
| The net on `*` last, or not at all | Skipped on purpose, by the user's decision: it would hide a mistake from the check |
| Tone against the microcopy, screen by screen | Done: 10 states, 0 disagree |
| Patterns move in their own files | Done as a number: 8 patterns, 0 move |
| Change of document, change of the shell at 45rem | Done: neither is animated, decided by the user |
| Focus never behind the motion | Done: the ring appears at once. The way out of the open Dialog by Tab was found and closed in the critique (A2) |
| `motion.html` live, no stub left, registered | Done |
| "Motion" sub-block only where something moves; the Motion column on every row with a reason | Done; the reasons for "none" were written at step 6, not at step 3 |
| Roll call before each round, N = M + K | Done: 17 = 7 + 10, 9 = 1 + 8, 12 = 5 + 7 |
| Idle control from both sides | Done, by Codex and by the roll call |
| The ban for stage 12 in two places | Done in three: `architecture.md` with its page, `design/system/CLAUDE.md`, `motion.md` |
| Two instruments, verification before editing, a second pass | Done, see below |
| Section on `pixel-proof.html` | Done |
| Checked on a real phone | **Not done.** Smoothness was measured on a laptop with the processor slowed six times |
| No roll-out, `design/_nav.js` and `wireframes/` untouched | Done |
| Closing ritual: status, decisions, `CLAUDE.md`, the `wip` mark | Done on 22 December 2026 after the user's go-ahead: D-31 to D-34, `CLAUDE.md` 124 to 128 lines |
| The group counter "4/4" | Skipped on purpose, decided at stage 09: the root renderer has no counters |
