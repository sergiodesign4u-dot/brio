# Onboarding gaps: what a newcomer could not understand

*Stage 13, step 1. This is an order for the documentation, not a report: every row names the step that closes it, and "Closed by" is filled as the stage goes. Shown on `handoff/handoff.html`. Readers: whoever writes the hand-off, and Claude in a new session.*

Two sources. The agents of the roll-out read the documents of stages 08 to 11 for the first time while they built screens. The agent of step 1 read the whole repository with a clean context, on 22 December 2026; the logs of critique were forbidden to it by path, and its reading log names none of their content (one heading listing printed the title of the section "Was to now", without the text).

Verdicts: **absent** (no answer in the repository), **elsewhere** (the answer exists, the route to it does not), **unseen** (it stands where the agent looked and does not read), **on purpose** (a decision nobody wrote down), **conflict** (two files answer differently).

## A. From the roll-out

| # | Question | Found by | Verdict | Step | Closed by |
|---|---|---|---|---|---|
| A1 | How to write the title of a base state, `NAV_ACTIVE`, `NAV_ACTIVE_LABEL`, a `description` the example does not have | roll-out, batch 1 | answered during stage 12 | none | the contract; fixed |
| A2 | The example screen linked to `wireframes/` and failed the check it was the example for | roll-out, batch 1 | answered during stage 12 | none | `share-owner.html`; fixed on all coloured screens |
| A3 | A plain `h2` or `h2.wf-card-h` for a card title | roll-out, batch 1 | answered during stage 12 | none | the contract; fixed |
| A4 | `justify-content:center`, and `stack` beside `block` | roll-out, batch 1 | answered during stage 12 | none | the rename map; fixed |
| A5 | Does a child screen keep `aria-current` on its parent tab | roll-out, batch 1 | answered during stage 12 | none | the contract; fixed. `shell.html` does not say it |
| A6 | The error icon hangs on the first words of an `aria-label` | roll-out, batch 1 | answered during stage 12 | none | `state.html` says it, the contract did not; fixed |
| A7 | "Five bars, always", while the grey screens carry 4 to 8 | roll-out, batch 1 | answered during stage 12 | none | `spark.html`; fixed |
| A8 | Which bars are emphasised: two oldest on 4.2, three on 4.1, two latest elsewhere | roll-out, batch 1 | answered during stage 12 | none | `spark.html`; decided by the user: the last two, on every screen |
| A9 | IA 4.1 asks for a subhead, a back link and a privacy link; the grey screen has none | roll-out, batch 1 | answered during stage 12 | none | IA node and grey screen disagree; the grey screen wins |
| A10 | Stale rows of 4.1 and 4.2 in the inventory of texts | roll-out, batch 1 | answered during stage 12 | none | `microcopy.md`; fixed |
| A11 | Who updates the "in colour" counts of the kit pages | roll-out, batch 1 | answered during stage 12 | none | nobody per batch: the parent counts them once, at step 5 |
| A12 | A disabled field looks open, though the kit page and the inventory say it fades | roll-out, batch 2 | answered during stage 12 | none | `input.html`, `inventory.md`; the rule now exists |
| A13 | A lock beside "Step 1 of 3" | roll-out, batch 2 | answered during stage 12 | none | `appbar.css`; fixed |
| A14 | "Brio setup" or "Brio" as the label of the wizard bar | roll-out, batch 2 | answered during stage 12 | none | `shell.html`; fixed |
| A15 | Delete a draft for a gap that is only visual? | roll-out, batch 2 | answered during stage 12 | none | the contract; fixed |
| A16 | Does the correction of `company.com` cover a typed value? | roll-out, batch 2 | answered during stage 12 | none | the contract; fixed |
| A17 | `noindex, follow` in the grey file, `noindex, nofollow` in the contract | roll-out, batch 2 | answered during stage 12 | none | the contract; fixed: copied from the grey file |
| A18 | `radio.html` says "the check-in, and only there", and 3.0 uses it | roll-out, batch 2 | answered during stage 12 | none | `radio.html`; fixed |
| A19 | A group of radios with no label of its own | roll-out, batch 2 | answered during stage 12 | none | the grey markup; fixed in colour with `role="radiogroup"` |
| A20 | 3.0 saving shows two sizes, the base page shows four | roll-out, batch 2 | answered during stage 12 | none | the grey screen; kept as it is |
| A21 | IA 3.0 has other size buckets and a "Why we ask" line; IA 3.1 to 3.3 other headings, and fixing a typo in place | roll-out, batch 2 | answered during stage 12 | none | IA nodes and grey screens disagree; the grey screen wins |
| A22 | IA 3.1 asks for loading that is "announced, not silent"; the grey screen has only `aria-busy` | roll-out, batch 2 | answered during stage 12 | none | the contract; fixed: `role="status"` on every loading screen |
| A23 | A visible sentence or the screen reader line, when a loading screen has both | roll-out, batch 3 | answered during stage 12 | none | the contract; the visible sentence wins, the two spare lines left `microcopy.md` |
| A24 | A message about two fields: which one is invalid, and is it announced | roll-out, batch 3 | answered during stage 12 | none | the contract; fixed: both, `role="alert"` |
| A25 | A lone link in `p.wf-micro` has no 44px | roll-out, batch 3 | answered during stage 12 | none | the rename rules; fixed |
| A26 | `referrer` meta on 2.4, `.wf-showrow` | roll-out, batch 3 | answered during stage 12 | none | the contract, the rename map; fixed |
| A27 | IA 2.1 to 2.4 name states with no grey screen: the reset request (enter email, send the link), invalid email, resend cooldown, sent again, requesting, already logged in, mismatch, weak password | roll-out, batch 3 | absent | 2 and 5 | `behaviour.md`, "no screen" rows and Outside the four flows |
| A28 | The name in the title: the node name or the short one of the screens | roll-out, batch 4 | answered during stage 12 | none | the short one the coloured base page uses; "Program detail", "Programs" |
| A29 | A save error that belongs to no field | roll-out, batch 4 | answered during stage 12 | none | `p.wf-err role="alert"` before the form, no `aria-invalid` |
| A30 | "Always on" lines stick together | roll-out, batch 4 | answered during stage 12 | none | the rename map did not name `.ci-priv`; fixed |
| A31 | `question-set.html` shows no read-only row | roll-out, batch 4 | answered during stage 12 | none | `question-set.html`; fixed |
| A32 | IA 5.2 wants no question chosen and Save disabled on a new setup | roll-out, batch 4 | answered during stage 12 | none | the grey screen is the edit of Steady Weeks, which has one question; kept |
| A33 | No line for the screen reader on `team-roster-loading.html` | roll-out, batch 5 | answered during stage 12 | none | `microcopy.md`; added |
| A34 | `role="list"` on a `nav` of links; a switch named only "On"; `p.wf-card-h`; is Settings marked | roll-out, batch 5 | answered during stage 12 | none | the contract; fixed |
| A35 | 6.0 open lists 17 people, the canonical data 18 | roll-out, batch 5 | answered during stage 12 | none | fixed by the decision of the user: Dev P., Invited |
| A36 | IA 8.1, 8.3, 8.4 name states with no grey screen: free, near the limit, past due, cadence, saved, pending email, deleting | roll-out, batch 5 | absent | 2 and 5 | `behaviour.md`, Outside the four flows; the list in `rollout.md` |
| A37 | The owner shell is not on the kit page | roll-out, batch 6 | answered during stage 12 | none | `shell.html`; added |
| A38 | `hidden` does nothing on `.wf-err` | roll-out, batch 6 | answered during stage 12 | none | `error-text.css`; fixed |
| A39 | The title of a state: "Payment failed" or the grey "Declined" | roll-out, batch 6 | answered during stage 12 | none | the Estimate; "Payment failed" |
| A40 | IA 7.1 to 7.3, 9.0, 9.2 name states with no grey screen: Send invite, sending, owner has access, processing, repeated failure, trending down, access ended, the digest with no score | roll-out, batch 6 | absent | 2 and 5 | `behaviour.md`, flows 2 and 3; the list in `rollout.md` |
| A41 | One solid button against U2, `closing-cta.html`, `plan.html` | roll-out, batch 7 | answered during stage 12 | none | the contract; fixed: U2 on public pages |
| A42 | Log in is `.wf-settings` on `shell.html` and `.wf-navlink` on the screens; two trust lines in the footer | roll-out, batch 7 | answered during stage 12 | none | `shell.html`; fixed |
| A43 | The title of a public page: from the IA node or "Brio - Name (1.0)" | roll-out, batch 7 | answered during stage 12 | none | the IA node; `index` and `contact` corrected |
| A44 | Cookie categories: checkbox or switch | roll-out, batch 7 | answered during stage 12 | none | `checkbox.html`; checkboxes, as in grey. The word beside them does not follow the tick: static prototype |
| A45 | IA 0.0, 1.0, 1.1, 11.0, 11.1, 11.3 name things with no grey screen: the app entry in the public bar for a logged-in visitor, a 404 inside the app, `noindex, follow`, a self-contained 500 page, the US opt-out, the reopened banner | roll-out, batch 7 | absent | 2 and 5 | the list in `rollout.md`, named on the page under Left out on purpose |
| A46 | Terms of Service and Cookie Policy are named by the product and written nowhere; the lawful basis, the place of storage and the term of backups are not decided | roll-out, batch 7 | absent | 5 | the page, Left out on purpose; `behaviour.md`, Not decided |

## B. Could not understand: the agent of step 1

| # | Question | Where it looked | Found by | Verdict | Step | What the check showed | Closed by |
|---|---|---|---|---|---|---|---|
| B1 | Where is a new state first drawn, now that `wireframes/` is frozen | CLAUDE.md, conventions.md, D-03, D-36, rollout.md | step 1 | on purpose | 5, 7 | intended: from the IA node straight into `design/`. Goes to `docs/decisions.md` | D-40.1 |
| B2 | How a new composition becomes a pattern when no grey screens appear any more | architecture.md 138, CLAUDE.md, patterns.html | step 1 | absent | 5 | a decision of the user: count on the coloured product, which is whole now | D-40.2; the stand says the new rule since 29 December 2026, `backlog.md` H11 closed |
| B3 | The full list of places where a new coloured screen is registered | design/_nav.js 12, overview.html, rollout.md, motion.md | step 1 | absent | 7 | `design/_nav.js` says "one row", and `design/overview.html` carries its own row and counter by hand | `one-shot.md`, "REGISTER IT" |
| B4 | The "Grey original" link of a screen that has no grey file | design/_nav.js 210 | step 1 | absent | 7 | the link is always built and would lead to a 404: a debt for `backlog.md`, the code is not touched here | `backlog.md` H3 |
| B5 | Stack, API, database, data model | signup.md 22, research/, DESIGN.md | step 1 | absent | 5 | signup.md leans on a "tech-stack hypothesis" that is written nowhere | D-40.3; `signup.md` |
| B6 | Is the next work done in this prototype or in an application elsewhere | README.md, AGENTS.md | step 1 | absent | 5 | the border of the package | D-40.3; the page, What this package is, and is not |
| B7 | Where the behaviour of the product belongs, when some of it lives in the navigator of the prototype | motion.md, design/_nav.js 217 | step 1 | absent | 2 | 3.0, 5.2, 8.4 and 11.3 | `behaviour.md`, Outside the four flows |
| B8 | How to run and publish the repository | README.md, _lib.mjs | step 1 | absent | 5 |  | the page, Where to start; `README.md` |
| B9 | When a cycle closes and how long it stays open | check-in-setup.md, canonical-lists.md, flows.md | step 1 | absent | 2 | was not decided | D-39.1 |
| B10 | What happens to an open cycle when its program ends | program-detail.md, program-detail-end.html | step 1 | absent | 2 | was not decided | D-39.2 |
| B11 | What drop fires the threshold alert | threshold-alert.md, settings-notifications.md | step 1 | absent | 2 | was not decided: only "drops meaningfully" | D-39.3 |
| B12 | When loading becomes an error, and what happens offline | conventions.md, voice.md, motion.md | step 1 | absent | 2 | was not decided | D-39.5 |
| B13 | When validation runs and where the focus goes | signup.md, voice.md, field.html | step 1 | absent | 2 | was not decided: the messages exist, the moment does not | D-39.6 |
| B14 | How long a toast stays, where it is mounted, what calls it | toast.md, toast.css | step 1 | absent | 2 | was not decided: "a few seconds". The place is in toast.md, not in the css; it stands on 11.4 only by a decision of the user | D-39.9: no toast in the MVP |
| B15 | Is ending a program confirmed, undone, or both | toast.md 24, program-detail-end.html | step 1 | conflict | 2 | the screens confirm and offer no undo; toast.md offers it | D-39.9: the dialog, no undo |
| B16 | Can several programs run at once, and which one does the Dashboard read | canonical-lists.md 28, dashboard.md | step 1 | absent | 2 | was not decided: Free has one active program, Starter is silent | D-39.7 |
| B17 | Which size maps to which program | canonical-lists.md 45 | step 1 | on purpose | 2 | an honest `[?]`: the mechanism is fixed, the content is not | D-39.8 |
| B18 | Which wording is the check-in question | voice.md 157, 5.1, 5.2, 10.2 | step 1 | conflict | backlog | a defect of the product: the dictionary wants one wording, 5.1 and 5.2 carry the other | `backlog.md` H1 |
| B19 | Who owns the text: `microcopy.md` or the grey screen | microcopy.md 57, D-36, rollout.md 175 | step 1 | conflict | 5 | `microcopy.md` since stage 12. Its own Section B still says the grey screen is current | D-40.7; `microcopy.md`, Section B; `rollout.md` |
| B20 | Try again or Retry | voice.md 164, toast.md, team-roster.md | step 1 | conflict | 5 | "Try again". Two IA nodes kept the old word | `toast.md`, `team-roster.md` |
| B21 | The order of buttons in a dialog on a phone, and is there an X | dialog.md 15 and 54, dialog.css | step 1 | conflict | 5 | no dialog of the product carries an X; IA still asks for one and for a bottom sheet | D-40.6; `dialog.md` |
| B22 | Is the dark theme shipped | README.md 69, architecture.md 88 | step 1 | on purpose | 5 | both themes are complete, light is the base, no person can switch it: the switch in the strip belongs to the prototype | D-40.4; the page, Which theme is the main one |
| B23 | Which words may stand in a Status pill | status.html 28, 5.1 | step 1 | conflict | backlog | the kit page lists four words, the product uses Active, Draft, Ended and Emoji too | `backlog.md` H4 |
| B24 | What a team with fewer than 5 people sees | flows.md 27, README.md | step 1 | absent | 2 | known: no screen; handed over by the decision of the user | `behaviour.md`, flow 1, Edge cases: no screen, handed over |
| B25 | Who decides after the hand-off, and how to reach them | decisions.md, CLAUDE.md, README.md | step 1 | absent | 5 |  | D-40.5; the page, Who decides |

## C. Understood it this way, where it differs from what was meant or was a guess

*The agent returned 54 conclusions. Conclusions 39 to 54 are a dry run of a feature that does not exist, pausing a program, and show where the documents run out. The other 38 were compared with the files; the rows below are the ones that need work. The rest match what was meant.*

| # | What it understood | What was meant | Verdict | Step |
|---|---|---|---|---|
| C1 | It would register a new state in `wireframes/docs/screens.md` too | That file is part of the frozen stage. The places are `design/_nav.js`, `design/overview.html`, the Estimate of `rollout.md` and the table of `motion.md` | wrong | 7 |
| C2 | Custom nudge scheduling was deliberately not done, so it would not add it | 1.0 Pricing sells it on Starter, while the sitemap parks it as LATER. The product promises what it does not have | wrong because of a conflict | backlog, for the user |
| C3 | It would accept a dead "Grey original" link on its screen | A dead link is a defect: the navigator must skip it when no grey file exists | wrong | backlog |
| C4 | "The grey screen wins" applied only during the roll-out | Right. It was a guess, because the contract still says it | right, by guess | 5 |
| C5 | It would skip the grey file for a new state | Right. It was a guess | right, by guess | 5, 7 |
| C6 | It would count new patterns on coloured screens | Right in intent, against the letter of architecture.md | right, by guess | 5 |
| C7 | It would follow the css of the dialog and not the sheet of IA | Right. It was a guess | right, by guess | 5 |
| C8 | A screen-only change needs `contract` and `sweep` and the eyes | `motion` too, it is short | incomplete | 7 |
| C9 | It would use the question of the dictionary and ask before touching 5.1 and 5.2 | Right | right, by guess | backlog |
| C10 | Validation on submit, focus on the first error; a timeout of its own choice | Nothing to compare with: not decided | no answer exists | 2 |

## D. Found while checking the rows

| # | What | Against what | Step |
|---|---|---|---|
| D1 | `canonical-lists.md` L2 says Growth is "50 to 200+", L3 has no "under 10" | the decisions of stage 12 are 51 to 200+ and "under 10" | 5 |
| D2 | `checkin-entry.md` still says the answers are "anonymous" | D-36 | 5 |
| D3 | `microcopy.md` gives 8 characters for the password on `signup-error.html` | the screen says 12 | 5 |

## E. The first exam: the change of plan, from the documents alone

An agent with a clean context built four states of 8.1 from `one-shot.md`. Its reading log holds no forbidden file. It asked nothing, stumbled in 17 places and decided 18 things by itself. The rows below were checked against the files; C1, C8 and B3 above are answered by the same prompt.

| # | Stumbled on | Closed by |
|---|---|---|
| E1 | Help promises cancelling at any time, D-39.11 refused a plan smaller than the team | decision of the user, D-41.1; Help, `behaviour.md`, `settings-plan-downgrade.html` |
| E2 | When a change starts was only in one line of Help | D-41.3; `behaviour.md`, 8.1 Change of plan |
| E3 | The state after success was missing and nobody asked for it | `settings-plan-scheduled.html`; `one-shot.md`, step 2 |
| E4 | Is 51 a minimum for Growth | D-41.2; `canonical-lists.md` |
| E5 | What "Change plan" opens | D-41.4; `behaviour.md` |
| E6 | The node said both "opens 7.2" and "needs its own dialog" | `settings-plan.md`: from Free, and from a paid plan |
| E7 | Three rules for leaving while an action runs | `behaviour.md`, "An action runs or fails in a dialog" |
| E8 | Where the error of a dialog stands | the same row |
| E9 | How running and failed states are linked | `behaviour.md`, "How states are linked in the prototype" |
| E10 | The last section sent the reader to a closed log | `behaviour.md`, last section |
| E11 | The number of pages grows and stands in many files | README and the page carry no number; `one-shot.md` says which counts are dated measurements |
| E12 | The register list was short | `one-shot.md`: `motion.html`, `dialog.md`, `sitemap.md` |
| E13 | A header cell "State" was taken for a zone of text | a bug of `handoff/tools/map.mjs`, fixed |
| E14 | "A second use makes it a component" was only in the css | `one-shot.md`, step on components |
| E15 | When buttons of a dialog stack | `dialog.md` |
| E16 | Canonical data was needed earlier | `one-shot.md`, order of reading |
| E17 | No word on how long the checks take | `one-shot.md`, checks |

**Decided by itself, 18.** Rules: the step to Growth, the start date, no charge today, the refusal and its button, the locked second button: now D-41 and `behaviour.md`. Numbers: the bill on Growth, now in "Canonical data". Shape: stacked actions, no Close, the title kept across states: now `dialog.md` and `behaviour.md`. Names of files: now `one-shot.md`. The wording stays its own work, checked against `voice.md`, and stands in `microcopy.md`.

**The screens stay** (D-41.5): six states, the refusal redrawn as a confirmation and two states added.

## F. The second exam: the password reset request, after the repairs

Another agent, another feature, four states of 2.4. No forbidden file in its log. **14 stumbles against 17, 17 own decisions against 18:** shorter, by a small margin. The first list was about rules of the product; the second is mostly about the names, the shell and the wording of a screen nobody had written yet.

| # | Stumbled on | Closed by |
|---|---|---|
| F1 | 2.1 or 2.4 owns the request | `reset-password.md`, Reached from; `login.md` |
| F2 | The name of a second screen inside a node | `one-shot.md`, THE FILES |
| F3 | "Error" on 2.4 is the stale link | `behaviour.md`, 2.3; `reset-password.md` |
| F4 | A stale reset link led to two places | the same rows; `link-expired.md` |
| F5 | "Log in" or "Back to log in" in the bar | `one-shot.md`: the nearest screen of the same node |
| F6 | The layout of a flow that crosses two nodes | the same line |
| F7 | "We" in an old string, "Brio" in the rule | `one-shot.md`, WORDS; backlog H15 |
| F8 | Which robots | `one-shot.md`, THE FILES |
| F9 | A public footer in the node, none on the screen | `one-shot.md`: the screens and the usage rules are right |
| F10 | Resend is active, the wait is not drawn | as meant: `behaviour.md`, "no screen" |
| F11 | `ia/login.html` lagged behind | fixed in the node and its page |
| F12 | `responsive.md` was not in the register list | `one-shot.md`, REGISTER; both rows filled |
| F13 | Counts of patterns are older than the screens | as meant: a measurement with a date |
| F14 | "Grey original" leads nowhere | `grey: false` in the row of `design/_nav.js`; `one-shot.md`, THE FILES |

**Decided by itself, 17:** six are wording, now in `microcopy.md`; the rest are names, robots, the shell and the expiry, closed by the rows above. **Left open by the agent:** the unknown address, now D-42; a failed sending, which follows "An action fails" of `behaviour.md`; the address of the page in the application, which belongs to the build.

