# Component inventory

*Read out of all 99 wireframe screens at stage 07, consolidated into units of a system at stage 08 step 2. The wireframes cover 100% of the product, so the composition of the system is a fact rather than a guess: a list written from the head would have offered a hero, a carousel and an accordion, and would have missed the privacy strip, which is the thing this product is actually made of.*

**Corpus.** 99 grey screens for "how often it occurs in the product", 24 coloured screens for "what already exists in colour". `design/` holds a sample, not the product, and every count below says which corpus it came from.

**Rules of entry.** A component enters the kit when it appears on **two or more screens**. A single appearance goes to "One-off" at the bottom. **One exception: form controls** (field, textarea, checkbox, radio, select) enter with a single appearance, because they are interaction primitives, they will end up in the system anyway, and while they sit in "One-off" their styles live on a screen and drift with every next one.

**Merge rule.** Two entries with the same anatomy that differ only in content are one component with variants. Anatomy means the set of zones and their order, not how many elements sit inside a zone: a dialog for log in, a dialog for "how this works" and a confirm dialog are one component. A zone that exists in one entry and is missing in the other is a different anatomy and a second row.

**Level is counted mechanically:** level = 1 + the highest level of what the component contains. Level 3 is the ceiling; inside it, organisms that contain no other organism load first. The level is not decoration: stage 08 derives the css split, the `@import` order and the build rounds from this column, and a composite loaded before its parts steals their rules.

---

## What consolidation changed

| | Before step 2 | After step 2 |
|---|---|---|
| Rows in the inventory | 37 | **37** |
| Atoms / molecules / organisms | 16 / 9 / 12 | **16 / 9 / 12** |
| Rows merged into another row | | 1 (Textarea into Input) |
| Rows added | | 1 (Error code, found at 2 screens in the One-off list) |
| Rows renamed | | 1 (Switch to Document switch) |
| Classes deleted as dead | | 1 (`.wf-media.tall`) |
| Rows in the rename map | | 4 |

**The count did not fall, and that is the honest result.** Consolidation is supposed to turn a list of occurrences into a set of units, and on most products it removes rows. Here it removed one and added one, because the merging work had already been done at stage 07: six dialogs were already one row, the app bar already carried six shells as variants, and the control census had already folded 459 occurrences into 17 families. What step 2 found instead was two rows that were **wrong** rather than duplicated, and one class that nobody wears. Reporting 37 to 37 is the result; reporting a reduction would have meant inventing one.

**37 components is above the 25 the pack calls a signal.** The signal is real and it is worth saying plainly: this product is drawn wider than an MVP. 47 screens plus 99 state pages was decided at stage 01 (D-11) and the scope question belongs upstream, in `cjm-to-be.md` and `sitemap.md`, not here. Nothing is cut at this stage: a system missing a component that stands on a screen is incomplete by definition, and the roll-out at stage 12 would hit the gap when it costs ten times more.

---

## Level 1, atoms

*Contain no other kit component. 16 components at stage 08, 17 since the Cannot line joined at stage 09 step 5.*

| # | Component | Axes and values | Grey screens | Colour screens (stage 12) | Photo | Motion |
|---|---|---|---|---|---|---|
| 1 | **Button** `.wf-btn` | **emphasis**: solid, outline. **size**: default, `compact` (app bar only). **content**: label, one value only, because no control in this product carries an icon. Width, full against auto, is layout and not an axis | 85 | 85 | no | answer |
| 2 | **Input** `.wf-input` | **content**: text, email, password, code, and **textarea** (merged in at step 2). **state**: rest, focus, error, disabled | 32 | 32 | no | answer |
| 3 | **Select** `select.wf-input` | one form. Anatomy differs from Input by one zone, the chevron, so it is a second row and not a variant | 2 | 2 | no | answer |
| 4 | **Checkbox** `input[type=checkbox]` | one form | 3 | 3 | no |none: the ring is at once, the tick is the browser's |
| 5 | **Radio option** `.wf-radio` | **state**: rest, checked, focus-within. The checked option takes the action colour and nothing else changes | 6 | 6 | no | answer |
| 6 | **Chip** `.wf-tag` | **emphasis**: outline, and `on` which fills with the soft accent and takes the action border. **state**, for the pressable chip: rest, hover, focus (both added at stage 11) | 8 | 10 | no | answer |
| 7 | **Status pill** `.wf-status` | **emphasis**: outline, and `on` for the live one | 16 | 16 | no |none: a label, the switch waits for M1 |
| 8 | **Outcome badge** `.wf-badge` | **emphasis**: `ok` soft accent fill, `warn` alert outline. **size**: one fluid ramp, 44 to 56px over 360 to 520 (stage 10; until then a smaller step under 520px) | 8 | 10 | no |none: no state |
| 9 | **Metric** `.wf-metric` | **content**: number plus unit | 17 | 17 | no |none: no state |
| 10 | **Spark** `.wf-spark` | **content**: five bars, the last two emphasised | 10 | 10 | no |none: no state |
| 11 | **Skeleton** `.wf-skel` | **size**: line, `tall` block, `act` action-sized. **content**: three widths | 9 | 9 | no | status |
| 12 | **Icon slot** `.wf-ico` | **size**: default, `sm`. **shape**: square, `round` | 6 | 9 | no, it carries a Solar glyph |none: no state |
| 13 | **Media slot** `.wf-media` | **size**: default, `shot`. The third value `tall` is deleted, see below | 6 | 10 | **yes**, this is where a photograph lands |none: no state |
| 14 | **Error text** `.wf-err` | one form. Stands inside a field and also on its own, on five screens, so it is not folded into Field | 7 | 8 | no |none: must be read at once |
| 15 | **Error code** `.wf-errcode` | one form. **Added at step 2**, see below | 2 | 2 | no |none: no state |
| 17 | **Cannot line** `.wf-cannot` | none, one form. **Added at stage 09 step 5**: left the holding pen of `oneoff.css` by the user's decision (backlog S12), because 7.0 Share with owner needs the same job; 7.0 wears it from stage 12 | 1 | 2 | no |none: no state |
| 18 | **Requirements list** `.wf-req` | **state**, per line: not met, met. **Added at stage 12** | 2 | 2 | no | none: at once |
| 19 | **See row** `.wf-see-row` | **content**: seen, `no`. **Added at stage 12**, two grey names merged | 3 | 2 | no | none: no state |

**Stage 12, new values on old axes.** Status pill: **role** label or switch (M1). Chip: **role** filter or label (V5). Outcome badge: the grey `.wf-mark` is `ok` and `warn`. Select: `--glyph-select` in both themes.

**Textarea is a variant of Input, not a component.** The markup is `class="wf-input wf-textarea"` on every occurrence: it is the input box with a resting height and vertical resize. Same anatomy, same zones, one added property. It was a separate row at stage 07 because the form-control exception listed it by name, and the exception is about **entering the kit with one appearance**, not about being a component of its own.

**Error code is added.** `.wf-errcode` stands on `not-found.html` and `server-error.html`, two screens, which is the entry rule exactly. Stage 07 put it in the One-off list by a miscount. It carried no rule in the stage 07 kit, only a local declaration on each grey screen, which is precisely the state the One-off list is supposed to make visible. It now has `design/system/components/error-code.css` and a page. Its form is taken from the product, not invented: `clamp(56px, 12vw, 96px)`, from the two grey screens. **One value is not carried across:** the grey prototype sets weight 800, and the coloured language tops out at 600. The error code joins the coloured scale rather than reintroducing a weight the system does not have. Recorded as a decision, and it is free of risk because neither screen exists in colour yet, so there is no "before" for it to differ from.

**Switch is renamed to Document switch, and the exception it entered under does not apply to it.** Stage 07 listed it as a form control with states "on, off". The product has no toggle switch anywhere. `.wf-switch` is the row of pill links on `legal.html` that navigates between the three legal documents, with `.on` marking the current one. It is a real interactive component and it stays, as a segmented navigation. The row is corrected rather than deleted, and the reason is recorded rather than edited away. *(That was stage 08. It left at stage 12, step 6: see the end of this file.)*

*Added with Horizon, D-43. None of them has a grey original.*

| # | Component | Axes and values | Grey screens | Colour screens | Photo | Motion |
|---|---|---|---|---|---|---|
| 43 | **Sky** `.wf-sky` | **mode**: ten compositions. **weather**: steady, dip, open, four programs; day, night | 0 | 6 | no | status |
| 44 | **Ridge** `.wf-ridge` | a closed week, `open` | 0 | 2 | no | none: no state |
| 45 | **Week mark** `.wf-mark` | steady, `high`, `low`, `dip`, `open` | 0 | 1 | no | none: no state |

## Level 2, molecules

*Contain atoms and no molecules. 9 components.*

| # | Component | Axes and values | Grey | Colour | Photo | Motion |
|---|---|---|---|---|---|---|
| 17 | **Field** `.wf-field` | **content**: label plus control, with hint, with error. **state**: rest, focus, error, disabled, all inherited from the control it holds | 30 | 33 | no |none: its control answers |
| 18 | **Copy field** `.wf-copy` | **content**: input plus button. **state**: rest, copied | 11 | 12 | no | answer |
| 19 | **Card** `.wf-card` | **content**: with heading `.wf-card-h`, without | 49 | 50 | no |none: no state |
| 20 | **Privacy strip** `.wf-strip2` | **content**: sentence, sentence plus link | 42 | 44 | no |none: no state |
| 21 | **Alert banner** `.wf-alert` | **content**: tag plus sentence plus action | 3 | 3 | no |none: motion would alarm |
| 22 | **Pulse card** `.wf-pulse` | **state**: ready, loading, dipping. **context**: default, and embedded inside the proof disclosure | 9 | 9 | no |none: its states are documents |
| 23 | **Program card** `.wf-progcard` | **content**: with badge row, without | 9 | 9 | **yes**, at stage 12 the library gets imagery |none: its Button answers |
| 24 | **List row** `.wf-list-row` | **content**: name plus status, name plus status plus row link. **state**: default, pending, active | 19 | 19 | no |none: its underline is at once |
| 25 | **Claims list** `.wf-claims` | **content**: five rows, lead plus body | 2 | 2 | no |none: no state |
| 26 | **Plan card** `.wf-plan` | **size**: default, `sm`. **emphasis**: default, `rec`. **Added at stage 12** | 3 | 3 | no | none: its Button answers |
| 27 | **Question set** `.ci-set` | **role**: choose `.ci-q`, read `.pd-q`. **Added at stage 12** | 6 | 2 | no | none: its controls answer |
| 28 | **Toast** `.fb-toast` | **outcome**: `ok`, `err`. **state**: open, closed. **Added at stage 12** | 1 | 1 | no | link, answer |

**Stage 12, new values on old axes.** Card: **emphasis** `.wf-danger`. Claims list: the row `.wf-claim`. List row: **content** `qa`. Alert banner: **emphasis** `settled`. Pulse card and List: no frame inside a Card.

The privacy strip on 42 of 99 screens is the most repeated component in the product after the button and the card. That is the mechanism made visible, and it is why it is a component rather than a paragraph.

*Added with Horizon, D-43. None of them has a grey original.*

| # | Component | Axes and values | Grey screens | Colour screens | Photo | Motion |
|---|---|---|---|---|---|---|
| 46 | **Answer** `.wf-answer` | **state**: rest, chosen, focus | 0 | 1 | no | answer, through the sky |
| 47 | **Program ground** `.wf-ground` | **shape**: card, wide; four lands | 0 | 11 | no | none: no state |
| 50 | **Seats** `.wf-seats` | **state**: rest, moved, focus | 0 | 2 | no | none |

## Level 3, organisms

*Contain molecules, or are the frame a screen stands in. Inside the level, the ones that contain no other organism come first. 12 components.*

| # | Component | Axes and values | Grey | Colour | Photo | Motion |
|---|---|---|---|---|---|---|
| 26 | **List** `.wf-list` | **state**: default, empty | 19 | 19 | no |none: no state |
| 27 | **State block** `.wf-state` | **content**: title, sentence, action. **emphasis**: default, error, which carries a mark | 17 | 17 | no |none: its Button answers |
| 28 | **System block** `.wf-sys` | one form | 2 | 2 | no |none: no state |
| 29 | **Proof disclosure** `.wf-see` | **state**: closed, open | 1 (4 until stage 11, which counted a plain panel and two row classes) | 1 | no | answer, link |
| 30 | **Dialog** `.wf-overlay` plus `.wf-dialog` | **emphasis**: default, danger. **state**: open, closed (stage 11). Merged at stage 07 from six: log in, upgrade, end program, delete account, manage roster, cookie consent | 7 | 6 | no | link |
| 31 | **Hero** `.wf-hero` | **content**: copy only, copy plus visual `.wf-hero-grid` | 12 | 12 | **yes** |none: no job for an entrance |
| 32 | **Split** `.wf-split` | **sky**: steady, open. A picture beside one short form; a strip on top of it in a narrow place (Horizon; until then Split auth, a form beside a panel of proof lines) | 2 | 26 | no |none: not interactive |
| 33 | **App bar** `.wf-appbar` | **shell**: operator, employee, wizard, auth, public, owner. **state**: current tab | 97 | 97 | no | answer |
| 34 | **Bottom tab bar** `.wf-tabbar` | one form, mobile only. **state**: current tab | 49 | 49 | no |none: no hover |
| 35 | **App footer** `.wf-appfoot` | one form | 49 | 49 | no | answer |
| 36 | **Public footer** `.wf-pubfoot` | **content**: trust line plus four columns | 16 | 16 | no | answer |
| 37 | **Content grid** `.wf-grid` | **layout**: main plus rail in a place over 42.5rem, one column at or under it (stage 10; until then under a 720px screen). The only organism that holds other organisms, so it loads last | 33 | 34 | no |none: layout is not animated |

**Form is a composition, not a styled component.** It is on 30 screens and it carries no rules of its own: a form in this product is a stack of fields plus one action, and every value in it belongs to the field, the input and the button.

---

*Added with Horizon, D-43. None of them has a grey original.*

| # | Component | Axes and values | Grey screens | Colour screens | Photo | Motion |
|---|---|---|---|---|---|---|
| 48 | **Stage** `.wf-stage` | default, `band`, `tall`, `wf-last`; the week inside it (`.wf-say`) | 0 | 6 | no | none: no state |
| 49 | **Story** `.wf-story` | the week, the horizon (`.wf-above`, `.wf-below`) | 0 | 1 | no | link |

## Axis values that occur exactly once in the whole product

*The pack asks for these separately: an axis value that occurs once is either a genuine one-off or a defect nobody noticed.*

| Component | Axis | Value that occurs once | Verdict |
|---|---|---|---|
| Document switch | the component itself | `legal.html` only | **Genuine one-off that still enters the kit**, because it is interactive navigation with three states and a rule already written. If it were left on the screen its states would be invented again at stage 12 |
| Split auth | the component itself | sign up and log in, so twice, not once | Fine, it meets the entry rule |
| System block | the component itself | maintenance and server error, twice | Fine |
| Alert banner | the component itself | three screens | Fine |
| Media slot | size `tall` | **zero occurrences** | **Defect. Deleted**, see below |

---

## The rename map

*Decided here, executed at step 6. Four rows. It is short for one reason, and the reason is a decision rather than an oversight: **the system keeps the `wf-` class names**, extending D-18. The coloured copy shares one vocabulary with its frozen grey original, and that shared vocabulary is the only thing that makes "the copy owns the visual layer and nothing else" provable by diff. Renaming every class would buy a tidier prefix and spend the proof.*

| Old selector | New class and variant | Screens in `design/` | Screens in `wireframes/` (for stage 12) |
|---|---|---|---|
| `.wf-appbar-inner .wf-btn` | `.wf-btn.compact` | `index`, `contact`, `contact-sent` | all 16 public screens |
| `.wf-see .see-body .wf-pulse` | `.wf-pulse` with the embedded context, declared and named, markup unchanged | `checkin-privacy` | `check-in-privacy`, `security-privacy` |
| `.wf-input` inside `.wf-copy` | unchanged class, the flex rule moves into `copy-field.css` as composition | `team-roster`, `team-roster-manage` | 11 screens |
| `.wf-media.tall` | deleted, no replacement | none | none |

**Why three of the four rows change no markup.** They are context overrides that stage 07 already argued about and kept as compositions: they change where a thing sits, not what it is. What step 2 changes is not the markup but the **address**: each one moves out of a shared kit file and into the css of the component that owns the composition, so the override stops being invisible.

---

## What is deleted

| What | Proof | Verdict |
|---|---|---|
| `.wf-media.tall` and `--size-media-tall: 340px` | stood at `kit.css:570` and `kit.css:504` in the stage 07 kit, worn by no screen in either corpus, and shown on no page | **Delete.** A rule nobody wears is not a variant waiting for a use, it is a decision nobody made. The media slot keeps two sizes, default and `shot` |
| the inventory row "Media slot: default, shot, tall" | the third value never existed | **Corrected** |
| `.wf-textarea` as a component row | markup is always `wf-input wf-textarea` | **Merged** into Input as a content variant. The class stays, the row goes |

**Nothing else is deleted, and one candidate was deliberately spared.** Six classes have a rule and stand on exactly one screen each: `.wf-avatar`, `.wf-quote`, `.wf-quote-by`, `.wf-quote-t`, `.wf-logos`, `.wf-logo`. Every one is on the home page, in colour and in grey, so they are used, not dead. They do not become components (one screen), and they do not go on a screen (a screen carries no styles). They go to `design/system/oneoff.css`, a named holding pen with the screen written beside each rule and the promotion rule above them, and they are listed on `architecture.html` so they are visible. The moment a second screen picks one up it moves into the kit as a component.

---

## One-off, not going into the kit

**Updated at stage 12, step 5.** 42 components: 18 atoms, 12 molecules, 12 organisms. Of the list below, `.wf-plan`, `.wf-plans` became a component; `.wf-faq*`, `.wf-flow`, `.wf-team`, `.wf-search`, `.wf-quick`, `.wf-show`, `.wf-rec`, `.wf-hyp` were merged into what exists (map in `rollout.md`); the rest have rules in `oneoff.css`. Layout helpers added: `.wf-col`, `.owner-col`, `.wf-beside`, `.wf-legal`, and the rhythm rules.

Each of these appears on exactly one screen. They stay where they are until stage 12 proves otherwise.

`.wf-person` (about), `.wf-plans` and `.wf-plan` (pricing), `.wf-faq`, `.wf-faqrow`, `.wf-faqq`, `.wf-faqa` (security and privacy), `.wf-toc`, `.wf-doc`, `.wf-legal`, `.wf-updated`, `.wf-pending` (legal), `.wf-flow` (security and privacy), `.wf-team` (about), `.wf-search` (help), `.wf-pill` and `.wf-eta` (maintenance), `.wf-quick` (not found), `.wf-rec` and `.wf-hyp` (pricing), `.wf-show` and `.wf-showrow` (reset password), `.wf-usebar` (settings plan), `.wf-saved` (check-in submit error), plus the six home page classes named above.

`.wf-contact` was listed here until stage 09, while the section below placed it in `layout.css`, where it is; the row was removed at stage 09 step 6.

**Counted again at step 2, against the whole 99 screen corpus.** One row left this list (`.wf-errcode`, two screens, promoted to a component). Everything else measured exactly one, so the list is not carrying a component in disguise. Three entries are worth watching, because they are one-offs today and patterns tomorrow: `.wf-cannot` ("what they never see"), `.wf-saved` ("answers saved") and `.wf-pending`. All three carry the trust argument, and if a second screen picks any of them up it moves into the kit rather than being copied. **`.wf-cannot` did, at stage 09 step 5:** 7.0 Share with owner needs the same job, and it became the Cannot line component.

## Layout helpers, in the system but not components

*Compositions rather than components: they arrange things and carry no identity of their own. No colour, no type, no radius. They go to `design/system/layout.css` and are shown on `geometry.html`.*

`.wf-grid4` (a four up card row on the marketing pages), `.wf-tags` (a row of chips), `.pg-facets` and `.pg-grid` (the program library filter row and its reflowing grid), `.wf-contact` (the contact page's two column split). **Moved out at stage 09:** `.wf-grid3` and `.wf-cta-final` stand on three and seven screens and became the Feature section and Closing CTA patterns in `design/system/patterns/`. `.wf-hero-grid` is **not** in this list: it is the hero's own composition and moves into `hero.css` with it.

**At width (stage 10).** `.wf-grid4` and `.wf-contact` are container queries over 42.5rem of place (two by two, and the form above the aside, at or under it); `.wf-tags` and `.pg-facets` wrap; `.pg-grid` is `auto-fill` with `--grid-col-min`. The content column `.wf-content` declares the container every one of them measures, and its inset ramps 16 to 20px over 360 to 520.

---

# Control census

*What the table above says is **which** components exist. The census says how many real **forms** each interactive component has and along which axes they differ. Both measurements live in `census.md`: the stage-07 pass over the grey product, and the stage-08 pass over the coloured screens, taken before the system and again after it.*

**Result of the second pass, in one line.** 459 controls on 24 coloured screens fold into **17 families and 23 forms**; eleven families have exactly one form; the border colour, which is the property that drifts first, has **two** values across the whole sample. The full tables, the drift verdicts and the three counter-lists are in `census.md`.

## Counter-list 1: one job, several forms

*The same action text carried by different emphasis. Twenty labels across the grey product, five inside the coloured sample. Read together with the voice dictionary: `voice.md` fixed **one action, one label**, and this is the visual half of the same rule, **one action, one form**.*

| Label | Forms | Decision at step 2 |
|---|---|---|
| **Try again** | solid, solid block, outline | The error state block owns it and its action is the only one on the screen, so it is **solid**. Outline occurrences are the ones to move |
| **See what changed** | outline and solid **on one screen** | **Outline in the alert banner, solid in the pulse card.** The alert banner already carries the whole urgency of the screen in its colour bar and its tag; a second solid button beside it would compete with the pulse card's own action. This is the rule the axis needed: **one solid action per zone**, and the banner and the card are two zones |
| **View full pulse**, **Edit check-in**, **End program**, **Browse programs**, **Send invites**, **Select**, **Save**, **Search**, **Back to programs**, **Continue** | solid and outline | **One solid action per zone** decides every one of them: the action that the screen exists for is solid, everything beside it is outline. Where a screen exists for that action alone (no program, expired link), the same label is correctly solid there and outline elsewhere |
| **Start free** | solid and solid `compact` | **Not this list.** `compact` is a declared size variant and the app bar is a different container |
| **View results**, **Finish setup**, **Saving...**, **Sending...**, **Activate**, **Reactivate**, **Back to dashboard** | one emphasis, two widths | **Not this list either.** Width is layout: full inside a one column container, auto beside a sibling. Recorded so stage 12 does not read them as a variant |

**The axis this produces, and it is the rule the button page will carry:** emphasis is not a property of a label, it is a property of a **zone**. One solid action per zone, everything else outline. That single sentence closes 19 of the 20 rows without a table of exceptions.

## Counter-list 2: control without a family

**Empty**, in both passes. Every control found in all four viewport walks fell into a family.

## Counter-list 3: control without a form

*Declared in the inventory, not drawn in colour. Closed by name at step 2, and every row has a decision rather than a hope.*

| Row | Decision |
|---|---|
| Document switch, System block, Checkbox, Select, all with zero coloured instances | **Built at step 5 from the rule the stage 07 kit already carried**, and for Checkbox and Select from the grey screen they stand on. Not invented: the form is taken from the product |
| Input disabled, Radio checked, List row pending, Document switch current, Select states, Checkbox checked | **Built at step 5 as states**, from the nearest relative in the family. Disabled is `--opacity-disabled` on every control that has it, checked is `--color-action`, pending is the muted ink already used by the list row's status |
| Error code | **Built at step 5** from the two grey screens, with the weight snapped to 600 |
| `.wf-media.tall` | **Deleted**, see above |

Nothing is deferred to the backlog from this list. The backlog at step 6 collects what the reconciliation decides not to build; everything the census found is buildable now, because every one of these has a real place in the product it can be copied from.

---

## What this means for the system

- 37 components at stage 08: **16 atoms, 9 molecules, 12 organisms**; 38 since stage 09 step 5, when the Cannot line entered as the 17th atom. The coloured sample carries 33 of them; four have no coloured instance and are built from the grey product.
- The `@import` order, the build rounds at step 5 and the stand groups all read the level column of this file, in this order, and nothing reads it by purpose.
- Two components need photography: the media slot and the hero. Both are in the coloured sample.
- The privacy strip, the state block and the pulse card carry the product's argument and repeat across clusters. A drift in those three would cost the most.

## Every component, its file and its page

*Filled at step 5, one row at a time, as each component was closed. The same table is rendered on `design/kit/overview.html` under Inventory.*

| Component | Level | css | Page | Grey | Colour | At width (stage 10) |
|---|---|---|---|---|---|---|
| Sky | 1 | `components/sky.css` | `sky.html` | 0, Horizon | 92 | fills its stage |
| Ridge | 1 | `components/ridge.css` | `ridge.html` | 0, Horizon | 13 | fluid |
| Week mark | 1 | `components/mark.css` | `mark.html` | 0, Horizon | 1 | does not adapt |
| Answer | 2 | `components/answer.css` | `answer.html` | 0, Horizon | 1 | container: three in a row over 35rem |
| Program ground | 2 | `components/ground.css` | `ground.html` | 0, Horizon | 14 | fluid grid |
| Seats | 2 | `components/seats.css` | `seats.html` | 0, Horizon | 2 | fluid |
| Stage | 3 | `components/stage.css` | `stage.html` | 0, Horizon | 81 | container: score and meaning side by side over 60rem |
| Story | 3 | `components/story.css` | `story.html` | 0, Horizon | 1 | fluid |
| Button | 1 | `components/button.css` | `button.html` | 85 | all | does not adapt: the placer sets its width |
| Checkbox | 1 | `components/checkbox.css` | `checkbox.html` | 3 | all | does not adapt |
| Chip | 1 | `components/chip.css` | `chip.html` | 10 | all | does not adapt: the row wraps in `.wf-tags` |
| Error code | 1 | `components/error-code.css` | `error-code.html` | 2 | all | does not adapt |
| Error text | 1 | `components/error-text.css` | `error-text.html` | 8 | all | does not adapt |
| Icon slot | 1 | `components/icon-slot.css` | `icon-slot.html` | 9 | all | fluid: 44 to 56px over 360 to 520 |
| Input | 1 | `components/input.css` | `input.html` | 32 | all | fluid: fills its field |
| Media slot | 1 | `components/media.css` | `media.html` | 10 | all | fluid: fills its slot, ratio kept |
| Metric | 1 | `components/metric.css` | `metric.html` | 17 | all | does not adapt |
| Outcome badge | 1 | `components/badge.css` | `badge.html` | 10 | all | fluid: 44 to 56px, glyph 22 to 26, over 360 to 520 |
| Radio option | 1 | `components/radio.css` | `radio.html` | 6 | all | does not adapt |
| Select | 1 | `components/select.css` | `select.html` | 2 | all | fluid: fills its field |
| Skeleton | 1 | `components/skeleton.css` | `skeleton.html` | 9 | all | fluid: fills its slot |
| Spark | 1 | `components/spark.css` | `spark.html` | 10 | all | does not adapt |
| Status pill | 1 | `components/status.css` | `status.html` | 16 | all | does not adapt |
| Alert banner | 2 | `components/alert.css` | `alert.html` | 3 | all | container: stacks at 30rem of place or less |
| Card | 2 | `components/card.css` | `card.html` | 50 | all | does not adapt: fills its slot |
| Claims list | 2 | `components/claims.css` | `claims.html` | 2 | all | does not adapt |
| Copy field | 2 | `components/copy-field.css` | `copy-field.html` | 12 | all | fluid: the link shrinks, the button keeps its size |
| Field | 2 | `components/field.css` | `field.html` | 33 | all | does not adapt: fills the form |
| List row | 2 | `components/list-row.css` | `list-row.html` | 19 | all | fluid: wraps, the name keeps 8rem |
| Privacy strip | 2 | `components/privacy-strip.css` | `privacy-strip.html` | 44 | all | does not adapt: wraps as text |
| Program card | 2 | `components/program-card.css` | `program-card.html` | 9 | all | fluid: fills a cell of the auto-fill grid |
| Pulse card | 2 | `components/pulse.css` | `pulse.html` | 9 | all | fluid: fills its column, the sentence stops at 44ch |
| App bar | 3 | `components/appbar.css` | `appbar.html` | 97 | all | shell: tabs in the bar from 45rem |
| App footer | 3 | `components/app-footer.css` | `app-footer.html` | 49 | all | fluid: wraps |
| Bottom tab bar | 3 | `components/tabbar.css` | `tabbar.html` | 49 | all | shell: shown under 45rem only |
| Content grid | 3 | `components/content-grid.css` | `content-grid.html` | 34 | all | container: main and rail over 42.5rem of place |
| Dialog | 3 | `components/dialog.css` | `dialog.html` | 6 | all | container: 27.5rem at most, full width under it |
| Hero | 3 | `components/hero.css` | `hero.html` | 12 | all | container: copy and visual side by side over 45rem of place |
| List | 3 | `components/list.css` | `list.html` | 19 | all | does not adapt: takes the place |
| Proof disclosure | 3 | `components/disclosure.css` | `disclosure.html` | 1 | all | does not adapt |
| Public footer | 3 | `components/public-footer.css` | `public-footer.html` | 16 | all | shell: four columns from 45rem, two by two under it |
| Split | 3 | `components/auth.css` | `auth.html` | 24 | all | container: two sides over 42.5rem |
| State block | 3 | `components/state.css` | `state.html` | 17 | all | container: the sentence stops at 46ch |
| System block | 3 | `components/system-block.css` | `system-block.html` | 2 | all | does not adapt |
| Cannot line | 1 | `components/cannot.css` | `cannot.html` | 2 | all | does not adapt |
| Requirements list | 1 | `components/requirements.css` | `requirements.html` | 2 | all | does not adapt |
| See row | 1 | `components/see-row.css` | `see-row.html` | 2 | all | does not adapt |
| Plan card | 2 | `components/plan.css` | `plan.html` | 2 | all | container: three a row over 42.5rem of place |
| Question set | 2 | `components/question-set.css` | `question-set.html` | 2 | all | fluid |
| Toast | 2 | `components/toast.css` | `toast.html` | 1 | all | fluid |

**The rename map is executed.** All four rows were carried out at step 6 and are recorded in the third list of `tokens-audit.md`.


---

## Patterns, the second level of the system (stage 09)

*A pattern is a composition that stands on three grey screens or more. It has a css file in `design/system/patterns/`, a page in `design/kit/`, a row in the Patterns group of `design/kit/_nav.js` (after Organisms) and an `@import` after every component. It carries no colour and no new value, and it selects the markup that already exists, so no screen gains a class (`docs/decisions.md` D-24). Screens are counted by the composition the file arranges: a screen counts when the pattern applies on it.*

| Pattern | css | Page | Composed of | Grey screens (IA nodes) | In colour (`design/`): screens are IA nodes, pages are their state pages | At width (stage 10) |
|---|---|---|---|---|---|---|
| **Page header** | no file since stage 09 step 6: base type carries it, its rule lives in `base.css` (D-26) | `page-header.html` | `.wf-eyebrow`, `h1`, `.wf-lead` (base type) | 18: 1.6, 4.0, 4.1, 4.2, 5.0, 5.1, 5.2, 6.0, 7.0, 7.1, 7.2, 7.3, 8.0, 8.1, 8.2, 8.3, 8.4, 11.4 | all, since stage 12 | container: the lead keeps 60ch, the H1 ramps with the scale |
| **Action pair** | `patterns/action-pair.css` | `action-pair.html` | Button, solid and outline, in `.wf-btns` | 21: 0.0, 1.1, 1.2, 1.3, 1.5, 3.1, 3.3, 4.0, 4.1, 4.2, 5.0, 5.1, 5.2, 6.0, 7.0, 7.1, 7.2, 7.3, 11.3, 11.4, server-error | all, since stage 12 | fluid: wraps |
| **Outcome head** | `patterns/outcome-head.css` | `outcome-head.html` | Outcome badge, `h1`, `.wf-lead`, then Privacy strip or Button | 7: 2.2, 2.3, 2.4, 10.3, 10.4, 10.5, 10.6 | all, since stage 12 | container: the lead's gap tightens at 30rem of place or less |
| **Read card** | `patterns/read-card.css` | `read-card.html` | Card, `h2`, Spark (optional), Metric, `.wf-micro` | 5: 4.0, 4.1, 6.0, 9.0, 9.2 | all, since stage 12 | does not adapt: the content grid decides |
| **Privacy card** | `patterns/privacy-card.css` | `privacy-card.html` | Card, Privacy strip, `.wf-micro` link | 5: 4.0, 4.1, 4.2, 5.1, 5.2 | all, since stage 12 | does not adapt: the content grid decides |
| **Form stack** | `patterns/form-stack.css` | `form-stack.html` | Field, Button (solid, block), `.wf-micro` after the form | 6: 1.3, 2.0, 2.1, 2.4, 3.0, 10.4 | all, since stage 12 | container: the narrow column, 30rem |
| **Closing CTA** | `patterns/closing-cta.css` | `closing-cta.html` | `h2`, `.wf-body`, Button (solid) | 7: 0.0, 1.0, 1.1, 1.2, 1.3, 1.4, 1.5 | all, since stage 12 | container: the sentence keeps 60ch, centred |
| **Feature section** | `patterns/feature-section.css` | `feature-section.html` | `h2`, `.wf-grid3`, Card, Icon slot | 3: 0.0, 1.2, 1.5 | all, since stage 12 | container: three a row over 42.5rem of place, one under |

**How the count was taken.** Step 1 counted exact sequences of children on every grey page and found 25 compositions on three nodes or more: 11 were the anatomy of an existing component, 3 too generic to be a composition (a heading over text), 2 folded into the Page header, and 9 candidates, of which 8 became patterns and the marketing page was left out by decision. The numbers above are measured again by each pattern's own selector, which is looser than an exact sequence, so several grew: Page header 17 to 18, Action pair 18 to 21, Privacy card 4 to 5, Form stack 4 to 6.

**Candidates**, with no file: settings list page (8.0, 8.3) and icon beside the privacy strip (1.0, 1.4) on two screens; none on three (D-26). Two left the list at stage 12, by the user's decision: the decision card, whose whole composition stands on 7.0 alone, and the owner pulse with a metric, which 9.0 and 9.2 build from a Pulse card and two Read cards and 7.0 in another order. Shown on `patterns.html`.

**Deleted at stage 12, step 6, by the decision of the user.** The Document switch, whose only screen, 1.6, lost its tabs; the logo strip, the testimonial, the avatar and the person card; the pending line of 1.6; five bar heights of the Spark; five rules for neighbours that no longer meet; `--red-600`, `--text-quote`, `--leading-quote`, `--size-switch`, and at step 7 `--size-logo-w`, `--size-logo-h`. Nothing moved on any screen (396 captures). The tables of stages 08 to 11 keep their rows: they record their own time.
