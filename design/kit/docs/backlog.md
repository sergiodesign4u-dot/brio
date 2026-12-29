# Backlog

*What the system deliberately does not carry yet, why, and which stage closes it. A row here is a decision, not a forgotten task: everything on this page was found, looked at, and left out on purpose.*

---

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

---

## Breaches of the usage rules (stage 09, step 1)

*A usage rule is checked by name on every screen; a breach is cured on the screen, never by bending the rule.*

| Rule | Screen | What breaks it | Who closes it |
|---|---|---|---|
| **U2**, one destination for every solid button | `contact` (1.3), grey and in colour | "Send message" in the form and "Start free" in the Closing CTA are two different main actions on one screen. Decided by the user at stage 09: a breach, not an exception. On a screen where somebody writes to support, a sign up call competes with the reason they came | Closed at stage 12 step 2: the Closing CTA left the contact page. `wireframes/` is frozen, so the grey page keeps it until then |


---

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

---

## Deferred by decision, not by oversight

| What | Why | Who closes it |
|---|---|---|
| **Breakpoints as tokens.** Fourteen media queries read 520, 640, 700, 720, 760 and 900 as plain numbers | Naming a breakpoint means deciding it, and responsive is stage 10. They are counted and listed on `geometry.html` so stage 10 finds them in one place rather than hunting | **Closed at stage 10:** one breakpoint, `--bp-shell-wide: 45rem`, in the shell only; every other query became fluid or a container rule (D-28, `responsive.md`) |
| **Motion tokens. Closed at stage 11, 22 December 2026:** `design/kit/docs/motion.md`. Until then no duration and no easing; the one animation was the disclosure chevron | Motion attaches to a state, and the states were only tokenised at this stage. Building a motion layer before that would have meant collecting states first | Stage 11, Animation |
| **A component token layer.** `--button-bg`, `--card-radius` and the like | Nothing needed one. Every state landed on a semantic role, so the point by point rule produced zero component tokens. An empty third level is a third set of names to rename through, without any flexibility in return | Only when a state fails to land on a role |
| **Photography inside the product.** The media slot only carries images on the public surfaces and the sign up panel | Attribute A5 was amended at stage 07 with the reason: a photograph of strangers on the screen where a person reports a hard week is decoration, and decoration is what A3 forbids | Not planned |
| **The remaining 74 screens in colour** | The sample is 25 of 99 by design (24 until stage 09 added 7.0). A screen is built once, when everything is ready, and everything is ready after stage 11 | **Closed at stage 12, 22 December 2026:** 99 of 99 (`rollout.md`) |

---

## Not deferred, decided against

| What | Why |
|---|---|
| A hover fill role (`--bg-hover`) | This product has no hover fill anywhere. Its hover language is a link darkening its ink and a bordered control darkening its line. A fill role nothing reads is the empty role trap |
| A success colour | Decided at stage 06, D-16. Principle 4: a dip is called a dip, and a success states the fact without celebrating. There is nothing for a green to do |
| A text role in the action colour | The action blue measures 4.27 against the page and would fail as text. It is never used as a label anywhere, and a role named for it would be an invitation to try |
| `.wf-media.tall` | Declared in the stage 07 kit, worn by no screen in either corpus, shown on no page. Deleted at step 2 rather than kept as a variant waiting for a use |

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
| H4 | **The page of the Status pill lists four words,** the product uses more: Active, Draft, Ended, Emoji | Choosing a word for a new screen | `design/kit/status.html` | low | open |
| H5 | **Forced colours take the icons and the chart away.** An icon is a mask over a background, and the system replaces the background | Windows high contrast, WCAG 1.4.11 in spirit; meaning stays in words | `base.css` and `spark.css`: a `forced-colors` block that gives them a system colour | medium | open |
| H6 | **The card fields of 7.2 have no `autocomplete`** | WCAG 1.3.5, level AA | markup of `design/upgrade.html` | medium, small work | closed: `autocomplete` stands on all three fields of `design/upgrade.html` (`cc-number`, `cc-exp`, `cc-csc`) |
| H7 | **A dialog does not take the focus, Esc does not close it.** Each dialog is a separate document with no script | `ia/docs/pages/dialog.md`, a keyboard user | the application, not the prototype | high, for the application | handed over |
| H8 | **Chips of 5.0 are 32 high to a finger where they wrap,** `--size-touch` asks for 44. The areas of two rows meet | The rule of the project; AA asks for 24 and is met | `chip.css` or the gap of the row | low | closed 29 December 2026: the filter chips left 5.0 in the critique rounds (R93). `<button class="wf-tag">` stands on 0 of the 140 pages; the rule waits for the first screen that brings a chip back |
| H9 | **The quiet bars of the Spark stand under 2 to 1 against the card** in both themes | Seeing the earlier weeks with low vision; the trend is said in words | a role of its own for the quiet bar in `tokens.css` | medium | closed on 23 December 2026: the Spark left the system (D-48) |
| H10 | **Nobody has run a screen reader, or the check-in and the dashboard on a real iPhone** (the home page was seen there on 24 December 2026) | The claim that the product is accessible | a manual pass | high | open |
| H11 | **Three pages of the stand say a pattern is counted on the grey screens.** The next screens are drawn straight in colour, so the count moves to the coloured product (D-40) | The next composition that repeats | `design/kit/docs/architecture.md`, `design/kit/architecture.html`, `design/kit/patterns.html`, and the same words in `CLAUDE.md` | with the first new pattern | closed 29 December 2026: the three pages count on `design/`. The sentence in `CLAUDE.md`, Design System, goes with the same audit |
| H12 | **Card icons are chosen by position,** so a card that moves changes its icon | Reordering cards on a public page | the icon rules of the system | low | open |
| H13 | **Product pictures are light in the dark theme,** which no person can switch on in the product | Shipping the dark theme | none | when dark ships | closed 29 December 2026: since Horizon a screen carries a drawn sky with its night, not a picture, and the pictures left `design/visuals/` (D-55) |
| H14 | **The strip of the prototype takes the width of a rail from the desktop size up,** so blocks that answer to their container fall back to one column a little earlier than in the product | Judging a layout just above the breakpoint | none: the product has no rail | none | known |
| H15 | **2.2 says "We sent a link" and says it for any address.** The voice names the product Brio, and D-42 keeps the presence of an account private on 2.4 only | One voice, one rule for every form that takes an email | text of `design/magic-link-sent.html` and its row in `voice/docs/microcopy.md` | low, small work | done after v1.0, December 2026 |
| H16 | **The sentence for a second change of plan is written and not drawn** | A choice that replaces another one | `design/settings-plan-confirm.html`, `design/settings-plan-downgrade.html` | with the application, where the state is known | open |
| H17 | **On 2.0 and 3.3 the text of an error stands inside the label,** so a screen reader says it as part of the name of the field. 2.1 and 2.4 are repaired | Hearing the name and the error apart | markup of `design/signup-error.html` and `design/invite-send-error.html`, as on `design/reset-password-request-error.html` | medium, small work | done after v1.0, December 2026 |
