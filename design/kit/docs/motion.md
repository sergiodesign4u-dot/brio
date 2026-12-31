# Motion: census, inventory of moments and the registry (stage 11)

*The decision record of what moves in Brio and why. Shown live on [`design/kit/motion.html`](../motion.html). Values live in `design/system/tokens.css`; this file says where each one came from.*

*Updated 23 December 2026 (D-48): ten components and two patterns left the system (listed at the end of `inventory.md`). The rows about them below record their own time.*

## Three jobs, and no fourth

A movement for which none of the three can be named does not enter the product.

| Job | The question a person has | Moments | Duration | Proof |
|---|---|---|---|---|
| Answer | Was I heard? | hover, focus, selected, a toggle | fast | the reply comes within 150ms |
| Link | Where did this come from? | a panel opens, a text unfolds | base or slow | the movement points at the source |
| Status | Is it still working? | loading | loop | the wait is clear without a word |

**One exception, the home page 0.0 (D-54, 24 December 2026).** Its motion tells the promise of the product and is none of the three. It lives in `design/system/home.js`, follows the scroll, runs only without `prefers-reduced-motion`, and no other screen loads it. The check of `motion.mjs` reads css and does not see it: it is proved by a walk down and back up the page.

## Registry of durations and curves

| Token | Value | Job | Moments | Origin |
|---|---|---|---|---|
| `--dur-fast` | 150ms | answer | hover, selected, chevron | The one duration the census found, carried forward |
| `--dur-base` | 220ms | link inside a component | disclosure text, the Toast, dialog leaving | About one and a half times the answer, the smallest step that reads as another speed |
| `--dur-slow` | 320ms | link, a large element; the way of the switch | dialog arriving, a step of the Story, the switch | The same step up again |
| `--dur-loop` | 1600ms | status; the switch under the pointer | skeleton, one way of the pulse; the stars and rays of the switch (D-50) | The fourth duration, decided by the user at step 1. A rhythm, not a speed |

| Token | Value | Where | Origin |
|---|---|---|---|
| `--ease-standard` | cubic-bezier(.4, 0, .2, 1) | every answer, and the loop | From the job. The even fade of C3 comes from running it there and back |
| `--ease-enter` | cubic-bezier(0, 0, .2, 1) | disclosure text, dialog arriving | From the job. C1 and C2 gave the fade and the direction, not the curve |
| `--ease-exit` | cubic-bezier(.4, 0, 1, 1) | dialog and toast leaving | From the job, the reverse of arrival |
| `--ease-even` | linear | the rays of the switch, a turn that never stops | D-50: any other curve would limp |

| Token | Value | Where | Origin |
|---|---|---|---|
| `--move-md` | 12px (.75rem) | dialog and toast arriving | C2, half of its 24px |
| `--opacity-loop` | .6 | skeleton, the low point | C3, raised from .5 |

A focus ring appears at once, with no duration: a person on a keyboard is looking for it.

There is no `--move-sm`: no moment reads one, and a token without a reader is a defect. Motion tokens have no theme pair, because a duration is not a colour.

## Less motion

A duty, not an option. One block, `@media (prefers-reduced-motion: reduce)` in `tokens.css`, sets the three durations to 1ms and the distance to 0, and every component that reads `var()` obeys without knowing it. The state still arrives; only the way there goes. `--dur-loop` is not shortened, because a loop at 1ms is a flicker: the component that loops switches its animation off.

## Decisions of step 1

| Decision | What it says |
|---|---|
| Colour may move | Text colour, fill and border colour may transition beside `transform` and `opacity`. Almost every answer in Brio is a change of ink or border, and none of them touches layout |
| States ordered | Chip hover and focus, Copy field copied, Dialog closed and open. Each is built as a state first, by the rule of stage 08 |
| States postponed | The On / Off switch and the Toast wait for stage 12: a component has to be chosen or created first |
| A fourth duration | For the skeleton loop only |
| References | Live public pages only: the free limit of MotionSites, three prompts, was already used up. No duration was taken from a reference |

## Components

Every component of a level is named, including the ones that do not move, so none is missed in silence. The transition sits on the resting selector, so the way back moves too.

### Atoms

Atoms: 17 = 7 that move + 10 that stand still on purpose.

| Component | States it has | Verdict | What moves | Job | Read in the browser | Note |
|---|---|---|---|---|---|---|
| Button | hover, focus, disabled | MOVES | border, under the pointer | answer | `border-color` 150ms | the solid one has no hover to move |
| Input | focus, disabled | MOVES | border, on focus | answer | `border-color` 150ms | ring at once |
| Select | focus, from Input; the list opens | MOVES | border on focus; the list fades in and comes down 4px | answer | `border-color`, `opacity`, `transform` 150ms | the list moves only where the browser lets it be styled (D-47) |
| Checkbox | focus, checked, disabled | STILL |  |  | `all` 0s | the only state of ours is the ring, and it appears at once. The tick is drawn by the browser |
| Radio option | hover, checked, focus | MOVES | border, under the pointer and when chosen | answer | `border-color` 150ms | the inset line and the ring at once |
| Chip | selected, hover, focus | MOVES | fill, border, ink | answer | `background-color, border-color, color` 150ms | hover and focus built at this step |
| Status pill | on | STILL |  |  | `all` 0s | a label. As an On / Off switch it waits for stage 12 |
| Outcome badge | none | STILL |  |  | `all` 0s | no interactive state |
| Metric | none | STILL |  |  | `all` 0s | no interactive state |
| Spark | none | STILL |  |  | `all` 0s | no interactive state |
| Skeleton | it is a state | MOVES | opacity, 1 to .6 and back | status | `wf-skel-pulse` 1.6s, infinite | stopped under reduced motion |
| Icon slot | none | STILL |  |  | `all` 0s | no interactive state |
| Media slot | none | STILL |  |  | `all` 0s | no interactive state |
| Error text | none | STILL |  |  | `all` 0s | motion would delay a sentence that has to be read at once |
| Error code | none | STILL |  |  | `all` 0s | no interactive state |
| Document switch | hover, current | MOVES | ink, under the pointer | answer | `color` 150ms | current is another document |
| Cannot line | none | STILL |  |  | `all` 0s | no interactive state |

**Found on the way.** The Document switch declared a hover, but the link rule of the content column outweighed it, so the ink rested in its hover colour and the hover was never seen. The rule in `base.css` is now lighter than a component. The 25 coloured screens did not move.

### Molecules

Molecules: 9 = 1 that moves + 8 that stand still on purpose.

| Component | States it has | Verdict | What moves | Job | Read in the browser | Note |
|---|---|---|---|---|---|---|
| Field | from its control | STILL |  |  | `all` 0s | the Input inside it answers |
| Copy field | copied | MOVES | border, when Copy is pressed | answer | `border-color` 150ms | the word changes at once. The transition is the Button's own |
| Card | none | STILL |  |  | `all` 0s | no interactive state |
| Privacy strip | none | STILL |  |  | `all` 0s | no interactive state. Its link answers at once, from base |
| Alert banner | none | STILL |  |  | `all` 0s | motion would add alarm to a calm sentence |
| Pulse card | ready, loading, dipping | STILL |  |  | `all` 0s | three documents, not a change in place. The Skeleton carries the wait |
| Program card | none | STILL |  |  | `all` 0s | the Button inside it answers |
| List row | hover and focus of its link | STILL |  |  | `all` 0s | the underline thickens at once, see below |
| Claims list | none | STILL |  |  | `all` 0s | no interactive state |

**An underline answers at once.** The inventory planned a transition for its thickness. The browser draws the line in whole pixels: from 1 to 2 it has two pictures and nothing between them, at every pixel density tried (1, 2 and 3). A transition would only make the answer late, so there is none, on the row link and on every text link.

### Organisms

Organisms: 12 = 5 that move + 7 that stand still on purpose.

| Component | States it has | Verdict | What moves | Job | Read in the browser | Note |
|---|---|---|---|---|---|---|
| List | none | STILL |  |  | `all` 0s | no interactive state |
| State block | none | STILL |  |  | `all` 0s | the Button inside it answers |
| System block | none | STILL |  |  | `all` 0s | no interactive state |
| Proof disclosure | closed, open, focus | MOVES | the chevron turns, the text fades in | answer, link | `transform` 150ms, `wf-see-in` 220ms | ring at once, closing at once |
| Dialog | open, closed | MOVES | the panel and its ground arrive and leave | link | `opacity`, `transform` 320ms in, 220ms out | the same for every dialog |
| Hero | none | STILL |  |  | `all` 0s | an entrance on scroll does none of the three jobs |
| Split auth | none | STILL |  |  | `all` 0s | the panel appears with the breakpoint, at once |
| App bar | hover, focus, current | MOVES | ink, under the pointer | answer | `color` 150ms | current is another document |
| Bottom tab bar | focus, current | STILL |  |  | `all` 0s | no hover is declared, current is another document |
| App footer | hover, focus | MOVES | ink, under the pointer | answer | `color` 150ms | the underline at once |
| Public footer | hover, focus | MOVES | ink, under the pointer | answer | `color` 150ms |  |
| Content grid | none | STILL |  |  | `all` 0s | layout. A reflow is not animated |

All 38 components of stage 11: 13 move, 25 stand still on purpose. Today there are 40 and 15 of them move: the Story, the Toast, the switch of the Status pill and the Sky came later. The Copy field is no longer counted, because the movement is of the Button inside it (counted from the css on 29 December 2026).

### Added with Horizon

| Component | States it has | Verdict | What moves | Job | Token |
|---|---|---|---|---|---|
| Sky | moving, still | MOVES | clouds, rain and fog drift slowly; a change of weather takes about a second. Drawn by `sky.js`, so there is no css duration | status; answer on 10.2 | none, in the script |
| Story | told, waits | MOVES | opacity of the words of a step | link | `--dur-slow` |
| Button | hover, pressed | MOVES | rises 2px, comes back when pressed | answer | `--dur-fast` |
| Ridge, Week mark, Answer, Program ground, Stage | see their pages | still | | | |

With less motion a sky is one still frame, and a change of weather is at once. Out of view and in a hidden tab nothing is drawn.

### Added at stage 12

| Component | States it has | Verdict | What moves | Job | Token |
|---|---|---|---|---|---|
| Status pill as a switch | on, off, hover, focus, disabled | MOVES | the disc and its shade (transform, opacity), the stars (opacity, transform), sky and edge (colour); under the pointer the stars twinkle and the rays turn, a loop | answer | `--dur-slow` for the way from the moon to the sun: 150ms would be a jump (D-47). The loop reads `--dur-loop`, asked for by the user, only while the pointer is there, stopped under less motion (D-50) |
| Toast | open, closed; Dismiss: hover, focus | MOVES | opacity and 12px; Dismiss: ink | link; answer | `--dur-base`; `--dur-fast` |
| Requirements list | met, not met | still | | | at once: it answers typing |
| See row, Plan card, Question set | none of their own | still | | | |

The bar of time in the Toast is drawn still: running, it would be a new duration, which is the user's decision. The switch and the Toast stand in the table "Screen by screen".

## Screen states

In this prototype every state is its own document, so nothing changes in place between loading, ready, empty and error. The rule for the product is the same: the new state replaces the old one at once, and only the wait itself moves.

| State | The words | Duration | Curve | Amplitude | Direction | Against the tone |
|---|---|---|---|---|---|---|
| Loading, 4.0 and 10.x | A skeleton, or "Sending your answer" | 1600ms, loop | standard, there and back | opacity 1 to .6 | none | Agrees: silent, and no chatter |
| Error, 4.0 | "Could not load your pulse. Something went wrong on our side. Your team data is safe." | at once | none | 0 | none | Agrees: a person needs the sentence, not its entrance |
| Error in a field, 2.0 | "This email already has an account." | at once | none | 0 | none | Agrees: no shake. It does not blame the reader |
| Error, 10.x submit | "It was not anything you did." | at once | none | 0 | none | Agrees: phase 3, the most conservative tone in the product |
| Empty, 4.0 and 5.0 | "No score for this cycle", "No active program yet" | at once | none | 0 | none | Agrees: a rise from below reads as loading, and nothing is loading |
| Alert, 4.0 | "Wellbeing dipped this week." | at once | none | 0 | none | Agrees: named plainly. Motion would be an alarm word |
| Success, 10.3 and 1.3 | "You are done.", "Message sent" | at once | none | 0 | none | Agrees: states the fact and does not celebrate |
| Success in place, Copy field | "Copied" | 150ms | standard | border colour only | none | Agrees: the same quiet fact, inside one button |
| Danger, 5.1 and 8.x dialogs | "End this program?" | 320ms in, 220ms out | enter, exit | 12px and a fade | from below | Agrees: the same for every dialog, so no dialog frightens by its motion |
| Privacy proof, 10.x disclosure | "See exactly what your manager sees" | 220ms | enter | a fade | in place, under its row | Agrees: phase 3, mechanism and not comfort |

Ten states checked against the tone of the voice document, 0 disagree. No line of copy had to change.

## Patterns

At stage 11 there were eight, and none moved: all stand still on purpose. The Closing CTA and the Feature section left with D-48, so six are here today. What answers inside them is a component. There is no split view in Brio, so no detail panel to bring in.

| Pattern | Verdict | Why |
|---|---|---|
| Page header | STILL | a heading, arrives with the document |
| Action pair | STILL | the two Buttons answer, the pair does not |
| Closing CTA | STILL | an entrance on scroll does none of the three jobs |
| Feature section | STILL | the same |
| Form stack | STILL | the fields and the button answer |
| Outcome head | STILL | success states the fact, an error is read at once |
| Privacy card | STILL | the privacy statement stands still, its link answers |
| Read card | STILL | a score that counts up would flatter the signal |

## Between screens

Decided by the user on 22 December 2026: a change of document is not animated. The inventory has no pair of screens with a link between them that needs it: all four links are movements inside one document, where the system carries them (the disclosure, the dialog, the toast, the scroll on Legal). Two other ways were looked at: a view transition declared once in the base file, and a special case for one flow.

Nothing moves when the shell changes at 45rem either. It happens while a person drags the edge of the window and does not look at the content, and moving a grid is expensive. The proof panel of Split auth and the tabs of the App bar appear at once with it.

## Screen by screen

The inventory below is sorted by moment; this cut is sorted by screen, for whoever draws the next one. It is counted, not written: the markup of every coloured page was searched on 29 December 2026 for the components that move. 152 pages, a Sky on 114 of them; on 4 the Sky is the only thing that moves. At stage 11 it was counted on the 99 grey pages.

**How to read a row.** Each component brings its own movement, with its duration, curve and reduced motion, from the table Components. Nothing is added on the screen. A focus ring and an underline are on every page and answer at once, so they are not repeated here. A Sky drifts, and with less motion it is one still frame.

**A screen and its dialog stay two documents** (decided by the user on 22 December 2026). A coloured page repeats its grey original: a link leads to the page where the dialog stands open, so the dialog does not move in the prototype. How it opens in place, with the focus and the keys, is live on `dialog.html`, and the developer takes it from there at stage 13. **A state that belongs to a component is not drawn on a screen.** "Copied" is one: the file shows the row at rest, and in the prototype `design/_nav.js` says the word after the press. No screen file carries a script for a state.

**On a screen:** no `transition`, no `animation`, no `@keyframes`, no inline style of motion, no duration and no curve. Motion comes with the component.

| Node | Screen | Answer | Link | Status |
|---|---|---|---|---|
| 0.0 | index.html | Button, App bar, Public footer, and `home.js` (D-54) | Story | Sky |
| 0.0 | home-operator.html | Button, App bar, Public footer |  | Sky |
| 0.0 | home-owner.html | Button, App bar, Public footer |  | Sky |
| 1.0 | pricing.html | Button, App bar, Public footer |  | Sky |
| 1.1 | security-privacy.html | Button, App bar, Public footer |  | Sky |
| 1.2 | about.html | Button, App bar, Public footer |  | Sky |
| 1.3 | contact.html | Button, Input, App bar, Public footer |  | Sky |
| 1.3 | contact-error.html | Button, Input, App bar, Public footer |  | Sky |
| 1.3 | contact-sent.html | Button, App bar, Public footer |  | Sky |
| 1.4 | help.html | Button, Input, Copy field, App bar, Public footer |  | Sky |
| 1.5 | segment-landing.html | Button, App bar, Public footer |  | Sky |
| 1.6 | legal.html | Button, App bar, Public footer |  |  |
| 2.0 | signup.html | Button, Input, App bar |  | Sky |
| 2.0 | signup-error.html | Button, Input, App bar |  | Sky |
| 2.0 | signup-loading.html | Input, App bar |  | Sky |
| 2.1 | login.html | Button, Input, App bar |  | Sky |
| 2.1 | login-error.html | Button, Input, App bar |  | Sky |
| 2.1 | login-loading.html | Input, App bar |  | Sky |
| 2.1 | login-deleted.html | Button, Input, App bar |  | Sky |
| 2.1 | login-owner.html | Button, Input, App bar |  | Sky |
| 2.2 | magic-link-sent.html | Button, App bar |  | Sky |
| 2.3 | link-expired.html | Button, App bar |  | Sky |
| 2.4 | reset-password-request.html | Button, Input, App bar |  | Sky |
| 2.4 | reset-password-request-error.html | Button, Input, App bar |  | Sky |
| 2.4 | reset-password-request-loading.html | Input, App bar |  | Sky |
| 2.4 | reset-password-request-sent.html | Button, App bar |  | Sky |
| 2.4 | reset-password.html | Button, Input, App bar |  | Sky |
| 2.4 | reset-password-error.html | Button, App bar |  | Sky |
| 2.4 | reset-password-loading.html | Input, App bar |  | Sky |
| 2.4 | reset-password-success.html | Button, App bar |  | Sky |
| 3.0 | onboarding-company.html | Input, Radio option |  | Sky |
| 3.0 | onboarding-company-error.html | Button, Input, Radio option |  | Sky |
| 3.0 | onboarding-company-loading.html | Input, Radio option |  | Sky |
| 3.1 | onboarding-program.html | Button |  | Sky |
| 3.1 | onboarding-program-loading.html |  |  | Skeleton |
| 3.1 | onboarding-program-error.html | Button |  |  |
| 3.1 | onboarding-library.html | Button |  | Sky |
| 3.2 | onboarding-invite.html | Button, Input, Copy field |  | Sky |
| 3.2 | onboarding-invite-loading.html | Button, Input, Copy field |  | Sky |
| 3.2 | onboarding-invite-sent.html | Button, Input, Copy field |  | Sky |
| 3.3 | invite-send-error.html | Button, Input, Copy field |  | Sky |
| 4.0 | dashboard.html | Button, App bar, App footer |  | Sky |
| 4.0 | dashboard-empty.html | Button, App bar, App footer |  | Sky |
| 4.0 | dashboard-open.html | Button, App bar, App footer |  | Sky |
| 4.0 | dashboard-loading.html | App bar, App footer |  | Skeleton, Sky |
| 4.0 | dashboard-error.html | Button, App bar, App footer |  | Sky |
| 4.0 | dashboard-noprogram.html | Button, App bar, App footer |  | Sky |
| 4.0 | dashboard-alert.html | Button, App bar, App footer |  | Sky |
| 4.0 | dashboard-first.html | Button, App bar, App footer |  | Sky |
| 4.0 | dashboard-first-noinvite.html | Button, App bar, App footer |  | Sky |
| 4.0 | dashboard-shared.html | Button, App bar, App footer |  | Sky |
| 4.0 | dashboard-free.html | Button, App bar, App footer |  | Sky |
| 4.1 | team-pulse.html | Button, App bar, App footer |  | Sky |
| 4.1 | team-pulse-empty.html | Button, App bar, App footer |  | Sky |
| 4.1 | team-pulse-open.html | Button, App bar, App footer |  | Sky |
| 4.1 | team-pulse-loading.html | App bar, App footer |  | Skeleton, Sky |
| 4.1 | team-pulse-error.html | Button, App bar, App footer |  | Sky |
| 4.1 | team-pulse-nodata.html | Button, App bar, App footer |  | Sky |
| 4.1 | team-pulse-dip.html | Button, App bar, App footer |  | Sky |
| 4.1 | team-pulse-free.html | Button, App bar, App footer |  | Sky |
| 4.2 | threshold-alert.html | Button, Input, App bar, App footer |  | Sky |
| 4.2 | threshold-alert-error.html | Button, App bar, App footer |  | Sky |
| 4.2 | threshold-alert-loading.html | App bar, App footer |  | Skeleton, Sky |
| 4.2 | threshold-alert-recovered.html | Button, App bar, App footer |  | Sky |
| 5.0 | program-library.html | Button, App bar, App footer |  | Sky |
| 5.0 | program-library-empty.html | Button, App bar, App footer |  | Sky |
| 5.0 | program-library-error.html | Button, App bar, App footer |  | Sky |
| 5.0 | program-library-loading.html | App bar, App footer |  | Skeleton |
| 5.1 | program-detail.html | Button, App bar, App footer |  | Sky |
| 5.1 | program-detail-saved.html | Button, App bar, App footer |  | Sky |
| 5.1 | program-detail-draft.html | Button, App bar, App footer |  | Sky |
| 5.1 | program-detail-draft-move.html | Button, App bar, App footer |  | Sky |
| 5.1 | program-detail-draft-money.html | Button, App bar, App footer |  | Sky |
| 5.1 | program-detail-draft-ties.html | Button, App bar, App footer |  | Sky |
| 5.1 | program-detail-end.html | Button, App bar, App footer | Dialog, already open here | Sky |
| 5.1 | program-detail-ended.html | Button, App bar, App footer |  | Sky |
| 5.1 | program-detail-error.html | Button, App bar, App footer |  | Sky |
| 5.1 | program-detail-loading.html | App bar, App footer |  | Skeleton |
| 5.1 | program-detail-notfound.html | Button, App bar, App footer |  | Sky |
| 5.2 | check-in-setup.html | Button, Select, Radio option, App bar, App footer |  |  |
| 5.2 | check-in-setup-error.html | Button, Select, Radio option, App bar, App footer |  |  |
| 5.2 | check-in-setup-loading.html | Button, App bar, App footer |  | Skeleton |
| 5.2 | checkin-preview.html | Button |  | Sky |
| 6.0 | team-roster.html | Button, Input, Copy field, App bar, App footer |  | Sky |
| 6.0 | team-roster-empty.html | Button, Input, Copy field, App bar, App footer |  | Sky |
| 6.0 | team-roster-pending.html | Button, Input, Copy field, App bar, App footer |  | Sky |
| 6.0 | team-roster-sent.html | Button, Input, Copy field, App bar, App footer |  | Sky |
| 6.0 | team-roster-open.html | Button, Input, Copy field, App bar, App footer |  | Sky |
| 6.0 | team-roster-loading.html | App bar, App footer |  | Skeleton, Sky |
| 6.0 | team-roster-error.html | Button, App bar, App footer |  | Sky |
| 6.0 | team-roster-manage.html | Button, Input, Copy field, App bar, App footer | Dialog, already open here | Sky |
| 6.0 | team-roster-revoke.html | Button, Input, Copy field, App bar, App footer | Dialog, already open here | Sky |
| 6.0 | team-roster-member.html | Button, Input, Copy field, App bar, App footer | Dialog, already open here | Sky |
| 6.0 | team-roster-remove.html | Button, Input, Copy field, App bar, App footer | Dialog, already open here | Sky |
| 6.0 | team-roster-code.html | Button, Input, Copy field, App bar, App footer | Dialog, already open here | Sky |
| 7.0 | share-owner.html | Button, App bar, App footer |  | Sky |
| 7.0 | share-owner-dip.html | Button, App bar, App footer |  | Sky |
| 7.0 | share-owner-access.html | Button, App bar, App footer |  | Sky |
| 7.0 | share-owner-revoke.html | Button, App bar, App footer | Dialog, already open here | Sky |
| 7.1 | invite-owner.html | Button, Input, App bar, App footer |  |  |
| 7.1 | invite-owner-sent.html | Button, App bar, App footer |  | Sky |
| 7.2 | upgrade.html | Button, Input, App bar, App footer | Dialog, already open here |  |
| 7.3 | payment-failed.html | Button, Input, App bar, App footer | Dialog, already open here |  |
| 8.0 | settings.html | App bar, App footer |  |  |
| 8.1 | settings-plan.html | Button, App bar, App footer |  |  |
| 8.1 | settings-plan-free.html | Button, App bar, App footer |  |  |
| 8.1 | settings-plan-confirm.html | Button, App bar, App footer | Dialog, already open here |  |
| 8.1 | settings-plan-loading.html | Button, App bar, App footer | Dialog, already open here |  |
| 8.1 | settings-plan-error.html | Button, App bar, App footer | Dialog, already open here |  |
| 8.1 | settings-plan-downgrade.html | Button, App bar, App footer | Dialog, already open here |  |
| 8.1 | settings-plan-scheduled.html | Button, App bar, App footer |  |  |
| 8.1 | settings-plan-scheduled-free.html | Button, App bar, App footer |  |  |
| 8.1 | settings-plan-growth.html | Button, App bar, App footer |  |  |
| 8.1 | settings-plan-growth-starter.html | Button, App bar, App footer | Dialog, already open here |  |
| 8.1 | settings-plan-growth-free.html | Button, App bar, App footer | Dialog, already open here |  |
| 8.1 | settings-plan-growth-scheduled-starter.html | Button, App bar, App footer |  |  |
| 8.1 | settings-plan-growth-scheduled-free.html | Button, App bar, App footer |  |  |
| 8.2 | settings-privacy.html | App bar, App footer |  |  |
| 8.3 | settings-notifications.html | Status pill, the switch, App bar, App footer |  |  |
| 8.4 | settings-account.html | Button, Input, Status pill, the switch, Copy field, App bar, App footer |  |  |
| 8.4 | settings-account-email.html | Button, Input, Status pill, the switch, Copy field, App bar, App footer | Dialog, already open here |  |
| 8.4 | settings-account-email-error.html | Button, Input, Status pill, the switch, Copy field, App bar, App footer | Dialog, already open here |  |
| 8.4 | settings-account-email-sent.html | Button, Input, Status pill, the switch, Copy field, App bar, App footer |  |  |
| 8.4 | settings-account-email-changed.html | Button, Input, Status pill, the switch, Copy field, App bar, App footer |  |  |
| 8.4 | settings-account-password.html | Button, Input, Status pill, the switch, Copy field, App bar, App footer | Dialog, already open here |  |
| 8.4 | settings-account-password-sent.html | Button, Input, Status pill, the switch, Copy field, App bar, App footer |  |  |
| 8.4 | settings-account-delete.html | Button, Input, Status pill, the switch, Copy field, App bar, App footer | Dialog, already open here |  |
| 9.0 | owner-dashboard.html | App bar |  | Sky |
| 9.0 | owner-dashboard-empty.html | App bar |  | Sky |
| 9.0 | owner-dashboard-preview.html | App bar |  | Sky |
| 9.0 | owner-dashboard-dip.html | App bar |  | Sky |
| 9.0 | owner-invite.html | Button |  |  |
| 9.0 | owner-welcome.html | Button |  | Sky |
| 9.2 | owner-digest.html | Button |  | Sky |
| 9.2 | owner-digest-dip.html | Button |  | Sky |
| 9.2 | owner-digest-preview.html | Button, App bar |  | Sky |
| 9.2 | owner-email.html | Button, Status pill, the switch |  |  |
| 10.0 | checkin-entry.html | Button, Input |  | Sky |
| 10.1 | checkin-privacy.html | Button, Proof disclosure, chevron | Proof disclosure | Sky |
| 10.1 | checkin-left.html | Button |  | Sky |
| 10.2 | checkin-questions.html |  |  | Sky |
| 10.2 | checkin-questions-loading.html |  |  | Sky |
| 10.3 | checkin-complete.html |  |  | Sky |
| 10.4 | checkin-expired.html | Button, Input |  | Sky |
| 10.5 | checkin-already.html |  |  | Sky |
| 10.6 | checkin-submit-error.html | Button |  | Sky |
| 11.0 | not-found.html | Button, Input, Copy field, App bar, Public footer |  | Sky |
| 11.1 | server-error.html | Button |  | Sky |
| 11.2 | maintenance.html | Button |  | Sky |
| 11.3 | cookie-consent.html | Button, App bar, Public footer |  | Sky |
| 11.3 | cookie-consent-manage.html | Button, App bar, Public footer | Dialog, already open here | Sky |
| 11.4 | toast.html | Button, App bar, Public footer, Toast, Dismiss | Toast |  |

## Cost of a frame

Nothing in the product moves a property that makes the browser lay the page out again: `transition: all` 0, `width`, `height`, `margin` and the like 0, a permanent `will-change` 0. So nothing had to be rewritten. The one shadow, on the chosen Radio option, is not animated.

Measured in the browser with the processor slowed six times, one movement at a time, at 360 and 1280px. It is a laptop slowed down and not a real phone.

| Movement | Property | Times the layout was computed | Frames over 33ms |
|---|---|---|---|
| Button, hover | border colour | 0 | 0 |
| Input, focus | border colour | 0 | 0 |
| Radio option, chosen | border colour | 0 | 0 |
| Chip, hover | fill, border, ink | 0 | 0 |
| App bar tab, hover | ink | 0 | 0 |
| Disclosure, opens | opacity | 2, both at the press | 1, at the press |
| Dialog, opens | opacity, transform | 2, both at the press | 0 |
| Skeleton, two seconds | opacity | 0 | 0 |
| For comparison: the same disclosure text by its height | height | 38 to 41, one for almost every frame | 0 to 1 |

The example by height did not lose frames here either: the page is short. It is the count that grows with the page, one layout for every frame, and that is why the rule stands before the trouble does.

## What the token override does not reach

Two rows, and both are closed.

| What | Why the token does not help | How it is closed |
|---|---|---|
| Skeleton, the endless pulse | At 1ms a pulse is a flicker, worse than the pulse | `skeleton.css` switches the animation off, the plate stays |
| Smooth scroll to a section | Its speed is set by the browser, not by a token | `base.css` asks for it only where the person has not asked for less motion |

Read in the browser on all 25 coloured screens and 59 pages of the stand, at 360 and 1280px, with the system setting emulated: nothing in the product runs longer than 1ms. Every state still arrives and looks the same as without the setting: 15 checked, 0 differ.

| Element | As usual | With less motion |
|---|---|---|
| Button, Input, Select, Radio option, Copy field | border-color 150ms | 1ms |
| Chip | background-color, border-color, color 150ms | 1ms |
| Document switch, App bar, App footer, Public footer | color 150ms | 1ms |
| Proof disclosure, the chevron | transform 150ms | 1ms |
| Proof disclosure, the text | wf-see-in 220ms | 1ms |
| Dialog, the ground and the panel | opacity, transform 320ms | 1ms, and no distance |
| Skeleton | wf-skel-pulse 1600ms, endless | off, a still plate |

**Not covered on purpose.** The rows of the roadmap rail fade their colour over 150ms. The rail is the frame of this portfolio, not the product.

**A net over everything is not there.** One rule on `*` could cut every duration for a person who asked for less motion, even one written by mistake. It would also hide the mistake from the check, so the user decided on 22 December 2026 to leave it out: `design/kit/tools/motion.mjs` fails on such a mistake and names the element.

---

## Part A. Census: what moved before the stage

| Where | What moves | Property | Duration | Curve | Where it lives | Fate |
|---|---|---|---|---|---|---|
| `design/system/components/disclosure.css` | the chevron | transform | 150ms | ease | component | moved onto the tokens at step 3 |
| `design/system/base.css` | scroll to an anchor | scroll-behavior | set by the browser | set by the browser | base | stays, switched off under reduce |
| `_nav.css`, three rules | rows of the roadmap rail | color, background | 150ms | ease, by default | portfolio chrome, not the product | stays outside the rules |
| `wireframes/_wf.css` | scroll to an anchor | scroll-behavior | set by the browser | set by the browser | frozen corpus | not touched |
| `research/*.html`, `ia/*.html` | page entrance, table rows, cards | opacity, transform, background, border-color | 100, 150, 500ms | ease | documents of the stages, not the product | not touched |

Counted over the design system and the 25 coloured screens. Measured in the browser on those screens and 58 stand pages (59 since this page was added), at 360 and 1280px, with and without reduced motion (`design/kit/tools/motion.mjs`).

| What | How many |
|---|---|
| Different durations | 1: 150ms, one rule |
| Different curves | 1: ease |
| Transitions on an expensive property | 0 |
| `transition: all` | 0 |
| Motion in a screen file | 0 |
| Does not obey reduced motion | 1: the smooth scroll, on every page. The chevron obeys |

## Part B. Inventory of moments

26 moments: 21 answers, 4 links, 1 status. 5 come from the screens and flows (B1), 21 from the register of states (B2). 5 had no state to move between: three are ordered, two wait for stage 12.

| Moment | Corpus | Job | Who carries it | Level | Duration | State | Done |
|---|---|---|---|---|---|---|---|
| Button, outline: the border darkens under the pointer | B2 | answer | Button | atom | fast | exists | done, step 3 |
| Button: focus ring | B2 | answer | Button | atom | at once | exists | done, step 3 |
| Input and textarea: ring and border on focus | B2 | answer | Input | atom | border fast, ring at once | exists | done, step 3 |
| Select: focus, inherited from Input | B2 | answer | Select | atom | border fast, ring at once | exists | done, step 3 |
| Checkbox: focus ring | B2 | answer | Checkbox | atom | at once | exists | done, step 3 |
| Radio option: the border darkens under the pointer | B2 | answer | Radio option | atom | fast | exists | done, step 3 |
| Radio option: an answer is chosen (border and inset line) | B2 | answer | Radio option | atom | fast | exists | done, step 3 |
| Radio option: ring on the row on focus | B2 | answer | Radio option | atom | at once | exists | done, step 3 |
| Chip: a category is selected (fill, border, ink) | B2 | answer | Chip | atom | fast | exists | done, step 3 |
| Chip as a button: hover and focus | B2 | answer | Chip | atom | hover fast, ring at once | built at step 3 | done, step 3 |
| Status pill as an On / Off switch in settings | B2 | answer | Status pill | atom | fast | NEEDS A STATE | postponed to stage 12 |
| Document switch: the ink darkens under the pointer | B2 | answer | Document switch | atom | fast | exists | done, step 3 |
| Skeleton: the data is still loading | B1 | status | Skeleton | atom | loop | exists | done, step 3 |
| List row: the underline of its link thickens | B2 | answer | List row | molecule | at once | exists | done, step 3 |
| Copy field: "copied" after Copy is pressed | B2 | answer | Copy field | molecule | fast | built at step 3 | done, step 3 |
| App bar: tabs, Settings and public links under the pointer | B2 | answer | App bar | organism | fast | exists | done, step 3 |
| App footer: links under the pointer | B2 | answer | App footer | organism | fast | exists | done, step 3 |
| Public footer: links under the pointer | B2 | answer | Public footer | organism | fast | exists | done, step 3 |
| Proof disclosure: the chevron turns | B2 | answer | Proof disclosure | organism | fast | exists | done, step 3 |
| Proof disclosure: focus ring | B2 | answer | Proof disclosure | organism | at once | exists | done, step 3 |
| Proof disclosure: "what your manager sees" appears | B1 | link | Proof disclosure | organism | base | exists | done, step 4 |
| Dialog: opens over the screen (upgrade, end program, delete account and the rest) | B1 | link | Dialog | organism | slow, leaves on base | built at step 4 | done, step 4 |
| Toast: arrives and leaves ("Invite sent") | B1 | link | not in the system | none | base | NEEDS A STATE | postponed to stage 12 |
| Text links: the underline thickens | B2 | answer | base.css | base | at once | exists | done, step 3 |
| Every link: focus ring | B2 | answer | base.css | base | at once | exists | done, step 3 |
| Legal: smooth scroll from the contents to a section | B1 | link | base.css | base | set by the browser | exists | done, step 5: off under reduce |

Every one of the 38 components was read. These 25 do not move, and neither does any of the eight patterns by itself (Page header, Action pair, Closing CTA, Feature section, Form stack, Outcome head, Privacy card, Read card). Buttons that say "Saving..." or "Sending..." stand still too: the word already names the wait.

| Level | Component | Why it stands still |
|---|---|---|
| atom | Checkbox | The ring appears at once, the tick belongs to the browser |
| atom | Status pill | A label. The switch is its second role (M1, `history.md`) |
| atom | Metric | A number that counts up decorates the signal. Principle 4: honest, not flattering |
| atom | Spark | The same: bars that grow celebrate a trend |
| atom | Outcome badge | Success states the fact and does not celebrate (voice, P3) |
| atom | Icon slot | Not interactive |
| atom | Media slot | Not interactive |
| atom | Error text | Arrives with a new document, and has to be readable at once |
| atom | Error code | Not interactive |
| atom | Cannot line | Not interactive |
| molecule | Field | Its states belong to the control inside |
| molecule | Card | Not interactive |
| molecule | Privacy strip | The privacy statement stands still. The link inside it moves with base |
| molecule | Alert banner | Arrives with the screen; motion would add alarm to a calm sentence |
| molecule | Pulse card | Loading and ready are two documents; the Skeleton carries the wait |
| molecule | Program card | The card is not pressed, the Button inside it is |
| molecule | List row | The underline of its link thickens at once: a browser draws it in whole pixels |
| molecule | Claims list | Not interactive |
| organism | List | Not interactive |
| organism | State block | The Button inside it answers |
| organism | System block | Not interactive |
| organism | Hero | An entrance on scroll does none of the three jobs |
| organism | Split auth | Its panel comes and goes with the shell breakpoint, at once |
| organism | Bottom tab bar | The current tab changes with the document; no hover is declared, focus comes from base |
| organism | Content grid | Layout. A reflow is not animated |

## Part C. References for character

Opened live on 22 December 2026. A reference answers one question, character, and only for a moment already in Part B.

| Row | Moment | Job | Source | What is there | What we take | What it gives the job | Against the tone |
|---|---|---|---|---|---|---|---|
| C1 | Proof disclosure: the text appears | link | [headspace.com](https://www.headspace.com/), the question "What is Headspace?" | The block opens at once and the text fades in. Measured after a press | A fade, and no animation of height | The text reads as belonging to the row that was pressed, and the layout is not recomputed on every frame | Agrees: quiet, on the screen where privacy is explained |
| C2 | Dialog: the panel arrives | link | [workleap.com/officevibe](https://workleap.com/officevibe), the chat window on the page | Rises 24px with a fade and a scale of .98. Read in the css, not seen playing | The direction: up, together with the fade | The panel reads as a new layer and not as a replaced screen | Taken with a change: half the distance, no scale. The same for default and danger |
| C3 | Skeleton: the data is loading | status | [typeform.com](https://www.typeform.com/), the chat avatar in its loading state | An even loop of opacity, 1 to .5 and back. Read in the css, not seen playing | An even fade there and back | Says that work goes on, with no direction and no shine | Taken with a change: a smaller amplitude, .6, because the plate is already pale |

Seen and not taken:

| Where | What | Why not |
|---|---|---|
| [ouraring.com/membership](https://ouraring.com/membership) | The answer changes its height | An expensive property: layout is recomputed on every frame |
| [cultureamp.com/pricing](https://www.cultureamp.com/pricing) | The dialog opens at once, with no motion | Honest, but it does not say where the panel came from |
