# History: the closed rows of the backlog and the journal of stage 12

*A dated archive. Nothing here is a rule: what is in force stands in [rollout.md](rollout.md), [backlog.md](backlog.md) and [architecture.md](architecture.md). Moved here word for word on 31 December 2026 (D-59). A class, a file or a count below is of its own day.*

*"The contract" and "the rename map" below are the ones of stage 12, for dressing grey screens. They ended with it and are kept in git: `git show 288c1f9:design/kit/docs/rollout.md`.*

# Part 1. Closed rows of backlog.md

## Found by the dry run over the still grey product (step 9)

*Four of the densest screens that have no coloured copy were read against the inventory: `team-roster-pending`, `share-owner`, `settings-account-delete`, `check-in-setup`. Then the same question was put to all 75 still grey screens mechanically: which classes do they wear that the system does not declare. Nothing was built in answer, which is the rule for this instrument.*

**Result in numbers.** 4 screens read by hand, 75 swept mechanically. **Five classes stand on two or more grey screens and are missing from the system**, which means the stage 07 inventory missed five rows. 70 more classes stand on exactly one screen each and are correctly absent. One class, `.wf-panel`, looked like the largest hole in the product and is not one.

| What is missing | Where it stands | Why it was left out | Who closes it |
|---|---|---|---|
| **`.wf-mark`**, a 46px round outline mark with a check glyph | `invite-owner-sent`, `payment-failed` | It is almost certainly an **outline variant of the Outcome badge** rather than a new component: same size family, same job, no fill. Deciding that from two grey screens with no coloured instance would be guessing at a variant rather than reading one. It becomes a row of the badge's axis matrix the moment either screen is coloured | Stage 12, roll-out |
| **`.wf-req`**, a list of password requirements with a tick per row | `reset-password`, `reset-password-loading` | Anatomy close to the Claims list, but with a state per row, which the claims list does not have. A second anatomy or a variant, and the difference is a state that only exists in a flow nobody has coloured yet | Stage 12, roll-out |
| **`.wf-claim`** (singular, not the `.wf-claims` list) | 2 screens | Looks like one row of the claims list used on its own. If that is what it is, it is not a component at all but a use of an existing one | Stage 12, roll-out |
| **`.wf-see-row`** | `settings-account-delete`, `settings-privacy` | A row inside the proof disclosure. Probably a content variant of Proof disclosure | Stage 12, roll-out |
| **`.wf-danger`** | `settings-account`, `settings-account-delete` | The destructive zone of the settings screen. The Dialog already has a danger variant; whether this is the same emphasis applied to a section or a separate component cannot be told from grey markup | Stage 12, roll-out |

**Decided at stage 12 step 2.** `.wf-mark` is the Outcome badge; `.wf-req` is a component; `.wf-claim` is a row of the Claims list; `.wf-see-row` is a component; `.wf-danger` is an emphasis of the Card.

**Why all five were deferred rather than built (stage 08).** Every one of them is a **variant question, not a missing component**: in each case the system already has the family, and what is unknown is whether the grey screen is showing a new value on an existing axis or a new anatomy. That question is answered by colouring the screen, which is stage 12. Building five components now to be safe would put five rows in the registry that the roll-out then has to merge back, and the merge is more expensive than the gap.

**What this changes for stage 12.** The roll-out starts with these five, not with a blank sheet, and its first act on each is to decide variant against component. That decision belongs in `inventory.md` before any css is written.

**`.wf-panel`, and why 97 of 99 screens is not a hole.** It is the grey prototype's own navigator panel, with `.wf-panel-head`, `-back`, `-badge`, `-sub` and `-here` under it. It is chrome of `wireframes/`, and the coloured screens replace it with `.dz-strip` in `design/_proto.css`. It is not product markup and it does not belong in the system. Recorded because a class on 97 of 99 screens looks like the biggest gap in the product until somebody opens the file.

## Breaches of the usage rules (stage 09, step 1)

*A usage rule is checked by name on every screen; a breach is cured on the screen, never by bending the rule.*

| Rule | Screen | What breaks it | Who closes it |
|---|---|---|---|
| **U2**, one destination for every solid button | `contact` (1.3), grey and in colour | "Send message" in the form and "Start free" in the Closing CTA are two different main actions on one screen. Decided by the user at stage 09: a breach, not an exception. On a screen where somebody writes to support, a sign up call competes with the reason they came | Closed at stage 12 step 2: the Closing CTA left the contact page. `wireframes/` is frozen, so the grey page keeps it until then |

## Found by the self-sufficiency test (stage 09, step 5)

*The next real screen of the product, `design/share-owner.html` (7.0 Share with owner), was assembled from `design/system/` alone, from its grey original, with no style on the screen. Nothing was built in answer: every gap below is shown on the screen as it is and written here as an order for the system. Measured in the browser at 360 and 1280, both themes.*

| # | What is missing | What it was needed for | Level that closes it | Priority | Status |
|---|---|---|---|---|---|
| S1 | **A spark bar at 58%.** The Spark carries height steps 32, 40, 48, 50, 52, 55 and 60; the owner trend needs 58 | the fifth bar of the owner trend. With no step it renders at 0px, so the trend shows a gap where a cycle is | component (Spark, a height step), or a decision that heights come from data rather than a fixed list | high: the screen misstates the data | closed at step 5: `.bar.h58` in Spark |
| S2 | **A lead inside a card that aligns with its heading.** `.wf-lead` centres itself, and inside a card at 1280 it stands 153px in from both edges under a left-aligned h2 | "The owner dashboard is a paid feature..." under "Invite your owner" | pattern (the decision card, S9) or the base rule of `.wf-lead`. The same defect as D-25, in a second context | high: reads as a layout error | closed at step 5: `.wf-lead` aligns with its heading in base.css (D-26) |
| S3 | **Space between a Content grid and the block after it.** 0px | the invite card under the two-column owner view | layout (Content grid) | medium | closed at step 5: `.wf-grid + *` in Content grid |
| S4 | **Space between a Privacy strip and the button row after it, inside a card.** 0px: the Action pair has margins for four contexts, and this is a fifth | the invite card | pattern (Action pair, a context) | medium | closed at step 5: `.wf-strip2 + .wf-btns` in Action pair |
| S5 | **Space between a button row and the helper line under it.** 0px | "On a paid plan already?..." under the two buttons | pattern (Action pair, a context) | medium | closed at step 5: `.wf-btns + .wf-micro` in Action pair |
| S6 | **A Pulse card that stands inside a card.** The pulse keeps its own border and padding, so the owner view is a frame inside a frame; the metric sits 0px under the read word, and the helper line 0px under the pulse | "What your owner will see": the read, the score, the trend and participation in one view | component (a Pulse variant for the owner view), or the pattern of S10 | medium | closed at stage 12 step 2: Pulse without a frame inside a Card |
| S7 | **A List that stands inside a card.** The list draws its own border inside the card, a second frame | "Your owner sees" and "Your owner never sees" | component (List, a flush variant inside a card) | medium | closed at stage 12 step 2: List without a frame inside a Card |
| S8 | **A focus ring on navigation links.** App bar tabs, Settings, the Tab bar, the App footer and text links fall back to the browser ring; only Button, Input, Checkbox, Radio and Disclosure read `--color-focus` | keyboard walk of this screen: the two buttons show the Brio ring, every link around them shows the browser one | component states (App bar, Tab bar, App footer, base links). The token exists; the rule does not. Found here, true of every coloured screen | high: accessibility and consistency | closed at step 5: `a:focus-visible` in base.css reads `--color-focus` |
| S9 | **The decision card reaches three screens.** A card with a heading, a lead, a privacy strip, an action pair and a helper line stood on two screens at step 1 (4.2, 5.1); 7.0 is the third | the invite card | pattern, by the rule of three screens. The decision to extract it is the user's | medium | measured at stage 12, batch 4: the whole composition stands on ONE grey page of 99, 7.0. 4.2 and 5.1 carry parts of it in separate cards. No pattern by the rule of three; closed by the user at batch 4 |
| S10 | **The owner pulse with a metric reaches three screens.** Read, metric, interpretation, spark and participation in one block stood on two screens (9.0, 9.2); 7.0 is the third | the owner view | pattern, by the rule of three screens. The decision to extract it is the user's | medium | closed at stage 12, the user's decision: not a pattern. 9.0 and 9.2 are a Pulse card and two Read cards, 7.0 is one Pulse card in another order |
| S12 | **A visual identity for what the owner never sees.** "Your owner never sees" is the same List as "Your owner sees", row for row, so granted and withheld read alike. The system already holds this exact job as a one-off, `.wf-cannot` in `oneoff.css` ("what they never see"), and the holding-pen rule says a second screen turns a one-off into a component | the privacy boundary on the screen where the operator hands the owner a number. Caught by the critique (design review) | component: `.wf-cannot` leaves `oneoff.css` and becomes a component, or a List row variant with a leading glyph. The grey 7.0 wears `.wf-list`, so the screen moves over at stage 12 | high: it is the product's differentiator | closed at step 5: the Cannot line component (`components/cannot.css`, `cannot.html`); 7.0 moves onto it at stage 12 |
| S13 | **Two honest-signal conflicts in the 7.0 copy.** The lead says the pulse "is trending up" while the read says "Steady" and "holding steady"; and the strip in the invite card says "You see a team-level signal only", addressed to the operator in a card that is about the owner | the header and the invite card. Caught by the critique (design review) | microcopy: `voice/docs/microcopy.md` and the grey screen, which is frozen, so the rewrite is a voice decision carried by stage 12 | medium | closed at stage 12 step 2: "holding steady", "Your owner sees" |
| S11 | **The microcopy inventory for 7.0 is out of date.** `voice/docs/microcopy.md` lists the text from before the voice rewrite ("the big picture", "loop in"); the screen carries the rewritten text, which lives only in the rewrite log and the grey screen | taking the text of a new screen from the inventory | microcopy (documentation) | low | closed at stage 12 step 2: microcopy 7.0 rows follow the screen |

**Closed in the system at step 5, by the user's decision.** S1, S2, S3, S4, S5, S8 and S12, each in its own file as the Status column names. The screen itself was not edited: 7.0 picked up S1 to S5 and S8 by itself, which is how a fix in the system is meant to arrive. S12 waits for stage 12, because the grey original of 7.0 is frozen and wears `.wf-list`. The look moved in four places and only there, measured by computed style on all 25 coloured pages against a capture taken before the change: share-owner (S1 to S5), program-library and program-library-empty (no visible change: the lead had already been held at the edge by D-25), contact (the hero lead moved from 197px right of its heading to its edge) and index (the helper line under the hero buttons moved 12px down from 0px). S6, S7, S11 and S13 stay open for stage 12; S9 and S10 stay candidates.

**Withdrawn at verification.** The design review reported the page header lead centred 153px off its heading as well; measured, the header lead sits at the heading's edge (margin-left 0, the D-25 rule), and only the lead inside the card is off (S2). The detector's `flat-type-hierarchy` ("h1 16px") is a static-parse artefact: the computed h1 is 34px. `kicker-above-heading` and `overused-font` are the system's own decisions (the page header eyebrow, Inter as the body face), and the `undersized-ui-text` and `low-contrast` hits sit in the roadmap sidebar, not on the product screen.

**What the test did not find missing.** Every class on the screen exists in the system; no component, no colour role and no state token had to be invented. The usage rules U1 to U12 all hold on the screen (step 5 report). The gaps are arrangement in new contexts, one value, one state rule that was missing everywhere, and two compositions that have now earned their third screen.

## Deferred by decision, not by oversight

| What | Why | Who closes it |
|---|---|---|
| **Breakpoints as tokens.** Fourteen media queries read 520, 640, 700, 720, 760 and 900 as plain numbers | Naming a breakpoint means deciding it, and responsive is stage 10. They are counted and listed on `geometry.html` so stage 10 finds them in one place rather than hunting | **Closed at stage 10:** one breakpoint, `--bp-shell-wide: 45rem`, in the shell only; every other query became fluid or a container rule (D-28, `responsive.md`) |
| **Motion tokens. Closed at stage 11, 22 December 2026:** `design/kit/docs/motion.md`. Until then no duration and no easing; the one animation was the disclosure chevron | Motion attaches to a state, and the states were only tokenised at this stage. Building a motion layer before that would have meant collecting states first | Stage 11, Animation |
| **The remaining 74 screens in colour** | The sample is 25 of 99 by design (24 until stage 09 added 7.0). A screen is built once, when everything is ready, and everything is ready after stage 11 | **Closed at stage 12, 22 December 2026:** 99 of 99 (`rollout.md`) |

## Found by verification (stage 09, step 6)

*Two rows of the step 6 verification table (`design/kit/docs/critique.md`, stage 09) belong to the roll-out rather than to this stage, by the user's decision.*

| # | What is missing | What it was needed for | Level that closes it | Priority | Status |
|---|---|---|---|---|---|
| V5 | **Chip used as a label in the grey screens.** Nine grey screens (7.1 among them) mark plans and programs with `.wf-tag`, the Chip, for a label that does not respond to a press ("Current", "Your upgrade"). The Chip page forbids exactly that and sends labels to the Status pill, whose words are the four of the voice dictionary | the roll-out of 7.1 and the program library | component (a Status pill with plan words through the voice pass, or a named label variant of the Chip): the user decides at stage 12 | medium | closed at stage 12 step 2: Chip, role label |
| V10 | **Section titles and lists without semantics on 7.0.** Three of the four sections are titled by `.wf-card-h` divs and the two lists are divs, so a screen reader hears one h2 for four sections. The markup is the frozen grey original | 7.0 and every screen whose card titles are `.wf-card-h` | markup at the roll-out; Card may need its title to be a heading element | medium | closed at stage 12 step 2: heading elements, `role="list"`; rule in the contract |

## Found by the width audit (stage 10, step 1)

*The width audit read all 99 grey pages; step 4 added two rows and the critique of step 6 three more. One finding belongs to the roll-out rather than to this stage, by the user's decision; the inline media queries of seven grey screens are taken into the system at stage 10 step 4 instead, so that stage 12 finds their behaviour ready and copies nothing.*

| # | What is missing | What it was needed for | Level that closes it | Priority | Status |
|---|---|---|---|---|---|
| R1 | **States of one node lay out differently in the grey corpus.** On 2.0 Sign up and 2.1 Log in only the base page carries the split auth with its proof panel; the error and loading pages are a single narrow column. On 1.3 Contact the error page drops the aside and pins its own 560px column. On a wide screen a person who mistypes an email watches the page change shape under them | a state is the same screen in another moment, so it keeps the layout of its node (`design/kit/docs/responsive.md`, Part B, rows 1.3, 2.0, 2.1) | stage 12, roll-out, when these states are coloured | medium | closed at stage 12 step 2: signup-error took the split; the rest by contract |
| R2 | **The plan grid inside a Dialog has no container.** 7.1 Invite owner and 7.2 Upgrade set two plans side by side and one column under a 460px viewport, by their own inline query. The Dialog does not declare `container-type`, so the system cannot answer this yet | Colouring 7.1 and 7.2 without carrying a media query into the screen file, which stage 10 forbids | Dialog (organism) declares `container-type`; the plan grid takes a container threshold measured on the coloured copy, reproducing the 460px switch on a screen without a scrollbar, and the threshold is added to `responsive.md` | stage 12 | closed at stage 12 step 2: fluid pair of plans, no container needed |
| R3 | **Legal documents have no layout helper.** 1.6 Legal sets a 220px contents column beside the text, one column under 720px, the contents sticky from 721px, all in an inline style | Colouring 1.6 without a media query in the screen file | A layout helper in `layout.css`, born there first, on the 42.5rem container threshold, with the sticky contents inside the same query | stage 12 | closed at stage 12 step 2: `.wf-legal` in `layout.css` |
| R4 | **The plans of 1.0 Pricing have no component.** `.wf-plans` and `.wf-plan` are a one-off in `inventory.md`, the holding pen of `architecture.md` waits for a plan card, and the grey page switches the row by its own query at 720px | Colouring 1.0 without a media query in the screen file (critique C10) | the plan card component in `components/`, its row on the 42.5rem container threshold, added to `responsive.md` | stage 12 | closed at stage 12 step 2: Plan card |
| R5 | **The icon beside the privacy strip on 1.0 and 1.4 lays out by inline style.** `display: flex` on the pair and spacing by `style=""`; `inventory.md` keeps the pair as a two-screen candidate that stays markup, and nothing says what replaces the inline style | Colouring 1.0 and 1.4 with no style in the screen file (critique C11) | a layout helper or a variant of the Privacy strip, decided when the two screens are coloured | stage 12 | closed at stage 12 step 2: `.wf-beside` |
| R6 | **Touch targets under 44px.** Row links Manage, Resend and Read are 36px tall, the compact Start free in the public header 33px, the public footer links 22px, a `.wf-micro` link on 4.0 20px (measured at 360). The pressable chip was fixed at stage 10 | `--size-touch` in `DESIGN.md`, WCAG 2.5.5 (critique C14) | the components that own them: List row, App bar, Public footer, and the link style in `base.css`, by the hit-area technique of the Chip where the look must not change | stage 12 | closed at stage 12 step 2: hit areas in List row, Button compact, Public footer, `a.wf-micro` |

## Found by the inventory of motion (stage 11)

*Two moments have no state to move between, and two defects were met on the way. All four wait for the roll-out, the first two by the user's decision at stage 11 step 1.*

| # | What is missing | What it was needed for | Level that closes it | Priority | Status |
|---|---|---|---|---|---|
| M1 | **An On / Off switch.** Settings and the cookie dialog show On and Off as a Status pill, which is a label and does not respond to a press | The answer to turning a setting on or off | a component: the Status pill as a button, or a switch of its own | when the settings screens are coloured | closed at stage 12 step 2: Status pill, role switch |
| M2 | **Toast.** `ia/docs/pages/toast.md` specifies it, the system does not carry it. It lists "Link copied" among its messages, and since stage 11 the Copy field says "Copied" in place, so the Toast must not say it a second time | "Invite sent", "Saved" and their failures: arrive and leave on `--dur-base` | a new component, five parts, and one line of `toast.md` | when 6.0 Team and 3.2 are coloured | closed at stage 12 step 2: Toast |
| M3 | **The join link is cut at 360.** In the Copy field on 6.0 Team the value needs 209px and has 196, so its last letters are hidden. It was so before stage 11. The rule of the component is a visible value | Checking or copying the link by hand on a phone | the Copy field: the button under the value in a narrow place | when 3.2 and 6.0 are coloured | closed at stage 12 step 2: the button goes under the value |
| M4 | **One class, two things.** On 1.1 Security and privacy `.wf-see` is a plain panel with a list, on the check-in it is the Proof disclosure that opens. The css of the disclosure would dress the panel wrongly | Colouring 1.1 | a name of its own for the panel, with `.wf-see-row` (above) and `.wf-seerow` looked at together | when 1.1 is coloured | closed at stage 12 step 2: `.wf-seepanel` with See rows |

## Found at the hand-off (stage 13)

*Stage 13 documents the product and does not change it. These wait for the user's word.*

| # | What is missing | What it was needed for | Level that closes it | Priority | Status |
|---|---|---|---|---|---|
| H1 | **The check-in question has two wordings.** 5.1 and 5.2 show one, 10.2 and the dictionary of `voice/docs/voice.md` another | The operator must see the question the team gets | text of five screens and their rows in `microcopy.md`: take the wording of 10.2 | high | done after v1.0, December 2026 |
| H2 | **1.0 sells custom nudge scheduling on Starter,** and the sitemap parks that feature as LATER | An honest price list | text: remove the line from `design/pricing.html`, `microcopy.md`, `ia/docs/pages/canonical-lists.md` | high | done after v1.0, December 2026 |
| H3 | **The "Grey original" link is built for every screen,** also for one that has no grey file | A new screen drawn straight in colour | `design/_nav.js` | when the first such screen is added | closed at stage 13, step 8: `grey: false` in the row, ten screens |
| H6 | **The card fields of 7.2 have no `autocomplete`** | WCAG 1.3.5, level AA | markup of `design/upgrade.html` | medium, small work | closed: `autocomplete` stands on all three fields of `design/upgrade.html` (`cc-number`, `cc-exp`, `cc-csc`) |
| H9 | **The quiet bars of the Spark stand under 2 to 1 against the card** in both themes | Seeing the earlier weeks with low vision; the trend is said in words | a role of its own for the quiet bar in `tokens.css` | medium | closed on 23 December 2026: the Spark left the system (D-48) |
| H11 | **Three pages of the stand say a pattern is counted on the grey screens.** The next screens are drawn straight in colour, so the count moves to the coloured product (D-40) | The next composition that repeats | `design/kit/docs/architecture.md`, `design/kit/architecture.html`, `design/kit/patterns.html`, and the same words in `CLAUDE.md` | with the first new pattern | closed 29 December 2026: the three pages count on `design/`. The sentence in `CLAUDE.md`, Design System, goes with the same audit |
| H13 | **Product pictures are light in the dark theme,** which no person can switch on in the product | Shipping the dark theme | none | when dark ships | closed 29 December 2026: since Horizon a screen carries a drawn sky with its night, not a picture, and the pictures left `design/visuals/` (D-55) |
| H15 | **2.2 says "We sent a link" and says it for any address.** The voice names the product Brio, and D-42 keeps the presence of an account private on 2.4 only | One voice, one rule for every form that takes an email | text of `design/magic-link-sent.html` and its row in `voice/docs/microcopy.md` | low, small work | done after v1.0, December 2026 |
| H17 | **On 2.0 and 3.3 the text of an error stands inside the label,** so a screen reader says it as part of the name of the field. 2.1 and 2.4 are repaired | Hearing the name and the error apart | markup of `design/signup-error.html` and `design/invite-send-error.html`, as on `design/reset-password-request-error.html` | medium, small work | done after v1.0, December 2026 |
| H18 | **A list made of `div` has no `role="list"` on 13 screens,** `dashboard.html`, `pricing.html` and `program-detail.html` among them, and the contract of a screen asks for it | A screen reader saying how many rows there are. axe does not report it | the screens, then a line in `contract.mjs` | low | closed 31 December 2026: 13 screens and the kit pages of the list carry both roles, and `contract.mjs` stops a `div` list or row without one |

# Part 2. The journal of stage 12, from rollout.md

*The file opened with these words while the stage ran:*

# Rollout: estimate, batches, contract, journal (stage 12)

*The system dresses the screens that are still grey. Nothing is drawn here. Shown on `design/overview.html`, section Rollout. The parent session keeps this file; a subagent reads it and never writes it.*

## Journal of additions

What the system gained because of the rollout. The last column matters most: the system was built from an inventory of the whole product, so every row is something it missed.

| Added | Ordered by | Why the inventory of stage 07 did not see it |
|---|---|---|
| Status pill as a switch | 8.3, 8.4 | The same class as the label; the inventory counted classes, not elements |
| Chip as a label | 1.0, 5.0, 7.1, 7.2 | The same: a span and a button under one class |
| Toast | 11.4 | One screen, under the entry rule of two |
| Plan card | 1.0, 7.1, 7.2 | Two grey names, `.wf-plan` and an inline `.plan`, counted as two one-offs |
| See row | 1.1, 8.2, 8.4 | Two grey names for one row, each on one screen |
| Requirements list | 2.4, two states | Counted by node, not by page |
| Question set | 5.1, 5.2 | Styled in the `<style>` of the grey pages, while the inventory read `_wf.css` |
| Card danger, Claim row, List row question and answer, Alert settled | 8.4, 1.1, 8.2, 1.4, 4.2 | Read as one-offs, or as an inline style on a known class |
| Pulse and List without a frame in a Card | 4.x, 9.0, 8.x | Nesting was not an axis of the inventory |
| Rhythm between blocks, `.wf-col`, `.wf-beside`, `.wf-legal` | most grey pages | Lived in inline styles, and an inline style has no class to count |
| Input, Select and Radio option, disabled | 2.0 loading, 3.0 loading, 3.2 loading | It did see it: the inventory and the kit page claimed the state, and no rule existed. Nobody measured it |
| `color-scheme` per theme | 3.0, 10.2 in the dark | The inventory looked at one theme; an empty radio was a white dot |
| One height for the field and its button | 3.2, 6.0 | Seen before and read as normal |
| `.wf-sr`, text for a screen reader only | every loading screen | It has no look, and the inventory counted looks |
| App bar, Settings marked as the current page | 8.0 to 8.4 | The grey shell marks nothing, IA 8.0 asks for it |
| List row that is a link | 8.0 | The one list of links, no coloured screen had it |
| Checkbox hit area, 44px | 5.2 | The checkbox stood on no coloured screen |
| Dialog, last row stacks under 18rem | 5.1 End | The one coloured dialog had its buttons stacked already |
| Gap between a breadcrumb and a Program card | 5.1 | Inline margin of the grey page |
| Skeleton `w60` | 3.1 loading | An inline width has no class to count |
| No lock beside "Step N of 3" | 3.x | The wizard was not in the coloured sample; the lock was drawn for the check-in |
| Gap between a heading and a block with no lead between | 3.1 error | Inline margin of the grey page |
| Metric whose unit wraps to a second line | 4.2 at 360 | Every metric of the sample fits one line |
| Gap under the last lead of a Card | 4.2 | The coloured sample never ended a card with a lead |
| Cards of three with a double gap, one taller than its neighbours | 0.0, 1.1 | The margin of the Card and the gap of the grid added up; at stage 07 it was read as the design |
| `.prow.no`, `.wf-sys a`, a word beside a button | 1.0, 11.1 | None of the screens was in the coloured sample |
| Toast: the card is as wide as the toast, the action goes under the words in a narrow place | 11.4 | The component was born at stage 12 and never seen with an action at 360 |
| Cookie banner sticky, not fixed | 11.3 | The grey page is short, and nobody scrolled it to the end |
| Line height of a dialog title | 11.3 at 360 | Every title before fits one line |

## Questions of the subagents

Collected after every batch, for stage 13. "Fixed" means the answer is written where it was missing.

| Batch | Question or guess | The file that should have answered |
|---|---|---|
| 1 | How to write the title of a base state, `NAV_ACTIVE`, `NAV_ACTIVE_LABEL`, a `description` the example does not have | the contract; fixed |
| 1 | The example screen linked to `wireframes/` and failed the check it was the example for | `share-owner.html`; fixed on all coloured screens |
| 1 | A plain `h2` or `h2.wf-card-h` for a card title | the contract; fixed |
| 1 | `justify-content:center`, and `stack` beside `block` | the rename map; fixed |
| 1 | Does a child screen keep `aria-current` on its parent tab | the contract; fixed. `shell.html` does not say it |
| 1 | The error icon hangs on the first words of an `aria-label` | `state.html` says it, the contract did not; fixed |
| 1 | "Five bars, always", while the grey screens carry 4 to 8 | `spark.html`; fixed |
| 1 | Which bars are emphasised: two oldest on 4.2, three on 4.1, two latest elsewhere | `spark.html`; decided by the user: the last two, on every screen |
| 1 | IA 4.1 asks for a subhead, a back link and a privacy link; the grey screen has none | IA node and grey screen disagree; the grey screen wins |
| 1 | Stale rows of 4.1 and 4.2 in the inventory of texts | `microcopy.md`; fixed |
| 1 | Who updates the "in colour" counts of the kit pages | nobody per batch: the parent counts them once, at step 5 |
| 2 | A disabled field looks open, though the kit page and the inventory say it fades | `input.html`, `inventory.md`; the rule now exists |
| 2 | A lock beside "Step 1 of 3" | `appbar.css`; fixed |
| 2 | "Brio setup" or "Brio" as the label of the wizard bar | `shell.html`; fixed |
| 2 | Delete a draft for a gap that is only visual? | the contract; fixed |
| 2 | Does the correction of `company.com` cover a typed value? | the contract; fixed |
| 2 | `noindex, follow` in the grey file, `noindex, nofollow` in the contract | the contract; fixed: copied from the grey file |
| 2 | `radio.html` says "the check-in, and only there", and 3.0 uses it | `radio.html`; fixed |
| 2 | A group of radios with no label of its own | the grey markup; fixed in colour with `role="radiogroup"` |
| 2 | 3.0 saving shows two sizes, the base page shows four | the grey screen; kept as it is |
| 2 | IA 3.0 has other size buckets and a "Why we ask" line; IA 3.1 to 3.3 other headings, and fixing a typo in place | IA nodes and grey screens disagree; the grey screen wins |
| 2 | IA 3.1 asks for loading that is "announced, not silent"; the grey screen has only `aria-busy` | the contract; fixed: `role="status"` on every loading screen |
| 3 | A visible sentence or the screen reader line, when a loading screen has both | the contract; the visible sentence wins, the two spare lines left `microcopy.md` |
| 3 | A message about two fields: which one is invalid, and is it announced | the contract; fixed: both, `role="alert"` |
| 3 | A lone link in `p.wf-micro` has no 44px | the rename rules; fixed |
| 3 | `referrer` meta on 2.4, `.wf-showrow` | the contract, the rename map; fixed |
| 3 | IA 2.1 to 2.4 name states with no grey screen: the reset request (enter email, send the link), invalid email, resend cooldown, sent again, requesting, already logged in, mismatch, weak password | outside the rollout: it dresses finished screens. For the hand-off |
| 4 | The name in the title: the node name or the short one of the screens | the short one the coloured base page uses; "Program detail", "Programs" |
| 4 | A save error that belongs to no field | `p.wf-err role="alert"` before the form, no `aria-invalid` |
| 4 | "Always on" lines stick together | the rename map did not name `.ci-priv`; fixed |
| 4 | `question-set.html` shows no read-only row | `question-set.html`; fixed |
| 4 | IA 5.2 wants no question chosen and Save disabled on a new setup | the grey screen is the edit of Steady Weeks, which has one question; kept |
| 5 | No line for the screen reader on `team-roster-loading.html` | `microcopy.md`; added |
| 5 | `role="list"` on a `nav` of links; a switch named only "On"; `p.wf-card-h`; is Settings marked | the contract; fixed |
| 5 | 6.0 open lists 17 people, the canonical data 18 | fixed by the decision of the user: Dev P., Invited |
| 5 | IA 8.1, 8.3, 8.4 name states with no grey screen: free, near the limit, past due, cadence, saved, pending email, deleting | outside the rollout: for the hand-off |
| 6 | The owner shell is not on the kit page | `shell.html`; added |
| 6 | `hidden` does nothing on `.wf-err` | `error-text.css`; fixed |
| 6 | The title of a state: "Payment failed" or the grey "Declined" | the Estimate; "Payment failed" |
| 6 | IA 7.1 to 7.3, 9.0, 9.2 name states with no grey screen: Send invite, sending, owner has access, processing, repeated failure, trending down, access ended, the digest with no score | outside the rollout: for the hand-off |
| 7 | One solid button against U2, `closing-cta.html`, `plan.html` | the contract; fixed: U2 on public pages |
| 7 | Log in is `.wf-settings` on `shell.html` and `.wf-navlink` on the screens; two trust lines in the footer | `shell.html`; fixed |
| 7 | The title of a public page: from the IA node or "Brio - Name (1.0)" | the IA node; `index` and `contact` corrected |
| 7 | Cookie categories: checkbox or switch | `checkbox.html`; checkboxes, as in grey. The word beside them does not follow the tick: static prototype |
| 7 | IA 0.0, 1.0, 1.1, 11.0, 11.1, 11.3 name things with no grey screen: the app entry in the public bar for a logged-in visitor, a 404 inside the app, `noindex, follow`, a self-contained 500 page, the US opt-out, the reopened banner | outside the rollout: for the hand-off |
| 7 | Terms of Service and Cookie Policy are named by the product and written nowhere; the lawful basis, the place of storage and the term of backups are not decided | by the decision of the user the tabs and the footer link are off; for the hand-off. "Terms" still stands in the consent line of 2.0 |

## Critique log

Batches 1 and 2, `/impeccable critique` in two isolated passes: A read the design, B measured (12 screens, both themes, 360 and 1280). Each row was checked against the file before it entered. A scored 25 of 40.

| Found by | Finding | Status |
|---|---|---|
| A | 4.2: the text advises a warm message to the team, the main button opens the program | confirmed; fixed by the user's decision: a ready message and Copy message |
| A | 3.3: a mistyped address cannot be corrected, though IA 3.3 says "see and fix a typo in place" | fixed: the addresses are fields, one button |
| A | 4.1: "once at least 5 people have answered" against "after the cycle closes". Shown in an open cycle, the first would reveal the fifth answer (D-02) | fixed: the state exists only after the cycle closes, on 4.0 and 4.1; IA, voice and texts follow |
| A | 3.0: a size is chosen in advance, IA 3.0 says none is and the button waits | fixed as IA says |
| A | 3.1, 3.2: no way back, IA names one on both | fixed: Back in the eyebrow, five pages |
| A | 4.2: "over the last two cycles", while the bars fall across all six | fixed: the first four are level, the last five equal the dashboard |
| A | 3.2: Finish is louder than inviting | withdrawn: IA 3.2 names Finish as primary, inviting is not required |
| A | 4.2 at 360: the main action is below the first screen | confirmed; the order is the grey one, kept |
| A | 3.0 error: not announced | fixed: `role="alert"` |
| A | 4px between a heading and its lead | confirmed; fixed: 8px on every screen |
| A, B | A breadcrumb link 17px high | fixed in `base.css`: 44px hit area |
| B | "Help" 30px and the tab "Team" 38px wide, both 44px high | kept: the width is the word |
| B | `flat-type-hierarchy`, 5 files | withdrawn: h1 computes to 26 and 34px |
| B | Disabled text at 2.84:1 in the light theme | kept: a disabled control is exempt from WCAG 1.4.3 |

Batches 3 and 4, the same two isolated passes (A read 15 screens, B measured 21, both themes, 360 and 1280). A scored 23 of 40.

| Found by | Finding | Status |
|---|---|---|
| A | 2.1, 2.4: "Forgot password?" opens the new password form with no email asked; "Request a new link" opens a second expiry screen. IA 2.1 names a reset request that has no grey screen | fixed in part by the user's decision: "Request a new link" on 2.4 leads to 2.1. The request screen itself has no grey original: for the hand-off |
| A | 5.1 Draft promises a separate Activate, 5.2 Save already activates. IA 5.1 and 5.2 disagree | fixed: no Activate on 5.1; "Save and activate" on 5.2 for a draft or an ended program, "Save" for an active one |
| A | 5.1 Active: "next check-in runs on schedule" gives no day, IA 5.1 asks for the next cycle date | fixed: "goes out Monday" |
| A | 5.2 save error shows one question of four and no send day, IA 5.2 says the form stays filled | fixed: the whole form, the error beside Try again |
| A | 5.1: Status and Manage carry the same actions twice | fixed: Manage removed, its line moved into Status |
| A | `aria-invalid` changes nothing to the eye | fixed in `input.css`: the edge takes `--line-alert`; moved 2.0, 2.1 and 3.3 errors only |
| A | The dialog title is in Inter, every other h2 in Inter Tight | fixed in `dialog.css` |
| A | IA dialog node puts the primary on top at 360, End program stands below | kept by the user; the IA line changed |
| A | An unchecked checkbox is a warm grey in the dark theme | kept: the browser's own control, its edge measures about 3:1 |
| A | 5.2: Save is far down at 360; the tag "Always on" stands inline; "Programs" twice on 5.0 error | kept: the grey order and words |
| B | 2.4: the label named the Show button, "New password" had no name | fixed in the screen and in the rename map |
| B | Tab reaches the page behind an open dialog | fixed: `inert` on `.wf-screen`, 5.1 End and 6.0 Manage; now in the contract |
| B | At 360 a focused control stops under the tab bar | fixed in `tabbar.css`: `scroll-padding-bottom`; 7 screens at two heights, 0 left |
| B | Focus does not move into the dialog, Escape does not close it | static prototype; for the hand-off |
| B | "Help" 30px, "Log in" 42px, "Team" 38px wide, all at least 44px high | kept: the width is the word |
| B | `flat-type-hierarchy`, 5 files | withdrawn: h1 computes to 26 and 34px |

Batches 5 and 6, the same two isolated passes over 18 screens. A scored 26 of 40.

| Found by | Finding | Status |
|---|---|---|
| A | 9.0, 9.2: "No sign anyone is at risk of leaving" speaks about people; an average of the team cannot say it | fixed: "The team score is in line with recent cycles" |
| A | 7.1 to 7.3: a team of 18 on Free, which ends at 10; "Stay on Free" is not a real way out | fixed: this part of the story is earlier, 10 seats and $50 a month |
| A | 8.1: Change plan, Downgrade and Upgrade all open "Upgrade to Starter", the plan they are on | the links stay on 8.1; the dialog that changes a plan is for the hand-off |
| A | The trend differs on 4.0, 7.0, 9.0 and 9.2, and 9.2 says "Up from last month" under "Steady" | fixed: one series, in Canonical data |
| A | 7.1 Sent: the solid button leads the operator into the owner view with no way back; the payment is not confirmed | fixed: Back to dashboard is solid, the payment and the address are named |
| A | 8.4 Delete: two equal buttons, Delete is open before DELETE is typed, what is lost is the quietest text | fixed: Cancel is solid, Delete waits for the word, a plain list |
| A | 8.4 Delete: "never stored by person" against "individual responses must remain deletable" in CLAUDE.md | fixed: "erased too, never shown by person"; not checked legally |
| A | 9.0 with no score: "waiting for the minimum", and a link to a digest that has a score | fixed: after a cycle closes; the link is gone |
| A | 8.1 "200+" leaves 51 to 199 without a plan; 8.3 "how often"; plan branches explained on 7.0 and 7.1; "proof surface"; the roster line missing on two states of 6.0 | fixed, all five |
| A | 7.2: the dialog is taller than the screen, its last lines are below the edge | kept: it scrolls inside itself and the last line is reached |
| B | 6.0, 3.2: the caption over a field is not its label | fixed: `label for` |
| B | Resend, Manage, Change and Download repeat with one name | fixed: the name says whose |
| B | Close in a dialog 35px wide | fixed in `dialog.css`: 44px hit area |
| B | The tabs of the app bar 42px high | fixed in `appbar.css`: 44px; the bar keeps its height |
| B | "Help" 28px and "Team" 37px wide, both 44px high | kept: the width is the word |
| B | `flat-type-hierarchy`, 13 files | withdrawn: h1 computes to 26 and 34px |

Batches 7 and 8, the same two passes (16 screens, both themes, 360 and 1280). A scored 23 of 40.

| Found by | Finding | Status |
|---|---|---|
| B | 11.3: at 360 the banner covers footer links reached with Tab | fixed: `scroll-padding-bottom` while a banner is on the page; Tab walked at 360 and 1280, 0 covered |
| A | 11.3 Manage: the word stays "Off" when the box is ticked | fixed in `_nav.js`; the word is a 44px hit area |
| A, B | 1.3: "Email us directly" opens the form that has just failed | fixed: `mailto:` on 1.3 and its error |
| A | 1.3: "Exact address pending", "being finalized" | fixed: prototype notes leave the coloured screens, an earlier decision |
| A, B | 1.0, 1.1: every "Read" opens the top of Help | fixed: the group in Help, or Security and privacy |
| B | 1.0: card titles are not headings | fixed: h3 |
| B | Privacy strips up to 146 characters a line | fixed in `privacy-strip.css`: the box spans, the words keep the measure |
| B | The current public page is not marked | fixed: `aria-current` and its ink |
| B | 11.4: the cross stands 10px above the centre of the button beside it | fixed in `toast.css` |
| A | 1.6: "Manage cookie settings" opens the banner first | fixed: it opens Manage |
| A | No public page says that the cycle must close first | fixed by the decision of the user |
| A | "Anonymous" against the right to delete your own answer | fixed by the decision of the user |
| A | 1.1: paid plans say "Start free", 50 is in two plans; 3.0 has no size under 10 | fixed by the decision of the user |
| A | 11.3: advertising cookies and "Do Not Sell" against the promise; 1.6 has no cookie section | fixed by the decision of the user |
| A, B | 1.2 four "Team member"; 1.5 links to itself, "Starter program", a trend that is paid | fixed by the decision of the user |
| A | 1.0, 1.1, 1.2: "honest proof it is working" with no customers | fixed by the decision of the user |
| A | 11.1 "nothing was lost"; 11.2 "getting an upgrade" | fixed by the decision of the user |
| A | 1.6 "only after you log in" against the score in the digest; Terms on Sign up | fixed by the decision of the user |
| A | Titles with node numbers; error states indexed | fixed by the decision of the user |
| A | 1.1 and 1.0 answers missing in Help: a seat, what the owner sees | fixed by the decision of the user |
| A | Long leads and the repeated privacy thesis; the picture for the wrong reader and one theme; no security content; 0.0 does little; icons by position; the reference page 11.4 | open, for step 7 |
| B | Landmarks inside `main`, no skip link; footer h3 after h1 | open, for step 7: the shell of every screen |
| B | `flat-type-hierarchy`, 14 files; contrast 1.00 on `.mk` | withdrawn: tokens are not resolved by the detector; the glyph is an icon |

## Final critique, step 7

Four sets, taken apart and merged after: Codex (two read-only passes, `gpt-5.6-luna`: code and system; texts and data), an audit in the browser (axe-core on 99 screens, two widths, two themes; text at 200% at 360), my pass over the canonical data, and the questions of the subagents above. The first run of the code pass stopped because the model was at capacity and was repeated.

| Class | What | Who found it | Status |
|---|---|---|---|
| Landmarks | The whole page stood inside `main`, no way past the bar | critique of batches 7-8 | fixed on 99 screens: `main` is the content column, 77 screens with links in the bar carry `.wf-skip` |
| Heading order | Footer `h3` straight after `h1` on 11.0, 11.3, 1.3 sent | critique, axe | fixed: footer titles are `h2` |
| Text at 200% | Bar, tab bar, footer and program cards left the screen at 360 | Claude | fixed in the system: 0 of 99 overflow. It was named and not fixed since stage 10 |
| Data drift | 10.1: the bars are not the canonical series | Codex | fixed |
| Document against page | IA 1.6 said that the legal text is not written | Codex | fixed: a draft, no legal review |
| Document against page | `inventory.md`: the Document switch "stays" and "deleted" | Codex | fixed with a note at the old line |
| Document against page | `README.md`: Rollout not started, 24 of 99 | Codex, twice | fixed at the closing of the stage |
| Data drift | 4.0 says "Dipping", 4.2 said "Steady to Low" about one alert | Claude | fixed by the decision of the user: "Steady to Dipping" |
| Promise | Help: "cancel" in Settings, Plan has only plan changes | Codex | fixed by the decision of the user: to cancel, move to Free |
| Promise | 9.2: Manage email frequency and Unsubscribe open the owner dashboard | Codex | for the hand-off: no grey screen |
| Flow | Flow 1: a team that has fewer than 5 people has no screen of its own | Codex | for the hand-off: no grey screen |
| Text | Long leads on the public pages, 49 to 101 words | critique | fixed by the decision of the user on 0.0, 1.0, 1.1, 1.2: 40 words or fewer |
| Picture | 0.0, 1.0, 1.1: "what the owner sees" was drawn from parts and read like the employee's screen | critique | fixed by the decision of the user: a capture of 9.0 |
| Picture | Product pictures are light in the dark theme | critique | kept: the product has no theme switch |
| Content | 1.1 says nothing of encryption, access or storage | critique | for the hand-off: no fact in the repository, and none is invented |
| Icons | Card icons are chosen by position | critique | kept; for the hand-off: a moved card changes its icon |
| Target size | 6 links under 24px in axe | axe | withdrawn: the target of the micro link is its 44px `::after`; the others stood under the sticky tab bar before scrolling |
| Contrast | 134 nodes in the first axe run | axe | withdrawn: read in the middle of a colour transition; 0 with transitions off |
| Legal | 1.6 states facts with no source | Codex | withdrawn in part: they repeat the rules of `CLAUDE.md` under a draft note; the review is still to be done |
| Living documents | IA nodes carry "Changed at Rollout" notes | Codex | withdrawn: the project marks a later change that way |

Clean by both: css in a screen file, classes outside the system, the five parts of a component (42 of 42), registry 99 of 99, links to `wireframes/`, forbidden words, contractions, em dash. The code pass of Codex ran `contract.mjs`, so on those classes it is not an independent proof.

### The contract of the stage

| Line | Answer |
|---|---|
| Estimate in numbers before the fan-out; debts closed first | done |
| Batches by flow, canonical data named once, contract in a file, five values given at every start | done |
| One screen for one agent | **not done**: an agent took one to four nodes of one flow |
| A batch of 5 to 7 screens | **not done**: 5 to 12 files, by whole flows |
| First batch accepted with a gate of the contract | done |
| No css, no foreign class in a screen file | done, `contract.mjs`, 99 files |
| A new component by the parent, five parts, a reason in the journal | done |
| Every screen accepted at a measured 360, in both themes | done |
| `/impeccable critique` at every batch | **in part**: one critique for two batches |
| Third census, dead classes decided | done, steps 5 and 6 |
| Coverage map walked by an instrument | done, 99 of 99 |
| `wireframes/` untouched | done |
| Safari, a real iPhone, a screen reader | **not done**: for the hand-off |
