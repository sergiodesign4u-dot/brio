# Behaviour: what happens, when, and where it leads

*Stage 13, step 2. The look is already readable in the code; this file holds what is not: conditions, states, edge cases, validation. Shown on `handoff/handoff.html`, section Behaviour, from step 5. Readers: a new developer, and Claude in a new session.*

## How to read it

- **It points, it does not copy.** Words live in `voice/docs/microcopy.md`; its key is the file name plus the Zone and Type columns, written here as `mc: signup.html / Error`. Looks live in `design/kit/<component>.html`.
- **Every row names its source:** a screen in `design/` (the state stands in the markup), `ia/docs/flows.md` (the transition), a node in `ia/docs/pages/` (a requirement), or D-39 in `docs/decisions.md` (what the files did not say and the user decided at the hand-off).
- **"No screen"** in the State column: the node requires the state and nobody has drawn it. Build it by the node, from the system.
- **A row with no source is not here.** It stands in "Not decided" at the end.
- In the prototype every state is a separate file, and a link stands in for the action. In the application the state changes in place.

## Rules for every flow

| Situation | Behaviour | Source |
|---|---|---|
| A guest opens an operator page | to 2.1 Log in; 5.0 and 5.1 return them to the page after it | the States of each operator node; `program-library.md`, `program-detail.md` |
| A logged-in person presses the name Brio on a public page | to 0.0 in their own state, `home-operator.html` or `home-owner.html`; a guest goes to `index.html`, from 2.x too | `design/kit/docs/audit-rounds.md`, R59 and R60; `home.md` |
| An owner opens an operator page | to 9.0 Owner dashboard | `dashboard.md`, `program-library.md`, `team-roster.md`, `settings.md` |
| A finished operator opens the wizard or an auth page | to 4.0 Dashboard | `onboarding-company.md`, `signup.md`, `login.md` |
| An operator with an unfinished wizard logs in | back into the wizard, at 3.0 | `login.md` |
| A page loads | skeleton in the shape of the page (component skeleton), one sentence for a screen reader | `design/dashboard-loading.html` and every other `-loading` page |
| A page fails to load | component state with a retry and a second way out | `design/dashboard-error.html`, `design/team-pulse-error.html`, `design/team-roster-error.html` |
| An action runs | the pressed button is disabled and says what is going on, fields lock, no second submit | `design/signup-loading.html`, `design/onboarding-company-loading.html`; `signup.md` |
| An action fails | what was typed stays; the message stands beside the retry | `design/onboarding-company-error.html`, `design/check-in-setup-error.html` |
| An action runs or fails in a dialog | the dialog stays open with its content. Once the request is sent every way out is locked, until then leaving is free. The message stands inside, above the retry. Only a payment that was refused replaces the content, since the reason is all there is to say | `dialog.md`; `design/settings-plan-loading.html`, `design/settings-plan-error.html`, `design/payment-failed.html` |
| How states are linked in the prototype | the action leads to the running state or straight to the result, whichever the neighbouring screens do; an error state is reached through the panel beside the screen | `design/_nav.js` |
| A field is wrong | component error-text under the field, input marked invalid; never colour alone | `design/signup-error.html`; `signup.md`, `login.md`, `contact.md` |
| A page takes longer than ten seconds, or there is no connection | the error state of that page; there is no offline mode | D-39 |
| A form is sent with a wrong field | fields are checked on submit, the focus goes to the first wrong one, and it is checked again while it is corrected; the buttons that wait (3.0, 5.2, 8.4, 10.2) wait | D-39 |
| A cycle runs | it opens on Monday and closes at the end of Friday, in the time zone of the company; the score follows the close. The day is not chosen in this version. The first cycle opens when the program starts, or on the next Monday when it starts on a Friday or a weekend (D-44), and closes at the end of Friday | D-39; `design/kit/docs/audit-rounds.md`, R46 and R47; `design/check-in-setup.html` |
| How many programs run | one at a time, on every plan, so the Dashboard has one source. The library and the drafts of the other programs say it; the running one is ended first | D-39; `design/program-library.html`, `design/program-detail-draft-move.html` |
| Something succeeded | said in place, on the screen itself; no toast and no undo in the MVP | D-39; `design/reset-password-success.html`, `design/invite-owner-sent.html` |
| A cycle is open | no score and no count of answers, for anyone, whatever the number of answers | `design/dashboard-open.html`, `design/team-pulse-open.html`, `design/team-roster-open.html`; `dashboard.md` |
| A cycle closed below the minimum | no score for that cycle, no partial number, no alert | `design/dashboard-empty.html`, `design/team-pulse-empty.html`; `threshold-alert.md` |

## Flow 1. Run wellbeing without HR training (Priya)

`index` → `signup` → `onboarding-company` → `onboarding-program` → `onboarding-invite` → `dashboard-first` → `dashboard` → `team-pulse`

### Steps

| # | Screen | Action | Leads to | Source |
|---|---|---|---|---|
| 1 | 0.0 `index.html` | main button | 2.0 | `design/index.html`; `flows.md` |
| 2 | 2.0 `signup.html` | create the account with a password | 3.0 | `design/signup.html`; `signup.md` |
| 2a | 2.0 | ask for a link instead | 2.2 `magic-link-sent.html`; the link opens 3.0 while the wizard is unfinished | `design/signup.html`; `magic-link-sent.md` |
| 3 | 3.0 `onboarding-company.html` | name and size, save | 3.1; the size drives the recommendation, and until there is content for others every size gets the program the prototype shows | `design/onboarding-company.html`; `onboarding-company.md`; D-39 |
| 4 | 3.1 `onboarding-program.html` | confirm the program | 3.2 | `design/onboarding-program.html`; `flows.md` |
| 4a | 3.1 | browse instead | `onboarding-library.html`, the library inside the wizard; the choice made there returns to 3.1 | `design/onboarding-program.html`; `onboarding-program.md` |
| 5 | 3.2 `onboarding-invite.html` | read what Free covers; send invites, or copy the link or the code | stays on 3.2 | `design/onboarding-invite.html`; `onboarding-invite.md` |
| 6 | 3.2 | finish, with or without invites | 4.0 `dashboard-first.html`, the first cycle is open; without invites `dashboard-first-noinvite.html`; the wizard closes for good | `design/onboarding-invite.html`; `onboarding-invite.md` |
| 7 | 4.0 `dashboard-first.html` | wait | the cycle closes by itself | `design/dashboard-open.html`; `flows.md`; D-39 |
| 8 | 4.0 `dashboard.html` | view the pulse | 4.1 `team-pulse.html`: score, reading, next step | `design/dashboard.html`; `flows.md` |

### States

| Node | State | When | What is there | Source |
|---|---|---|---|---|
| 2.0 | submitting | the form is sent | `signup-loading.html` | `design/signup-loading.html` |
| 2.0 | error | the email has an account; the password is short | `signup-error.html`; the way to log in stands in the message under the email, the button stays "Create account" | `design/signup-error.html`; `signup.md` |
| 3.0 | default | nothing is chosen | the button is disabled until there are a name and a size | `design/onboarding-company.html`; `onboarding-company.md` |
| 3.0 | saving, error | the save runs, fails | `onboarding-company-loading.html`, `-error.html`; values are kept | the same files |
| 3.1 | loading | the recommendation resolves | `onboarding-program-loading.html` | `design/onboarding-program-loading.html`; `flows.md` |
| 3.1 | error | no recommendation | `onboarding-program-error.html`; the way on is the library | `design/onboarding-program-error.html`; `onboarding-program.md` |
| 3.2 | sending | invites go out | `onboarding-invite-loading.html`; finishing stays possible | `design/onboarding-invite-loading.html`; `onboarding-invite.md` |
| 3.3 | partly failed | one address or more failed | `invite-send-error.html`; the address is corrected in its field, one button retries the failed ones | `design/invite-send-error.html`; `invite-send-error.md` |
| 4.0 | no program | none is running | `dashboard-noprogram.html`, to 5.0 with nothing running, `program-library-empty.html` | `design/dashboard-noprogram.html`; `dashboard.md` |
| 4.0 | open | the cycle runs | `dashboard-open.html` | `design/dashboard-open.html` |
| 4.0 | no score | closed with fewer answers than the minimum | `dashboard-empty.html`, to 5.2; a quiet link to 6.0 | `design/dashboard-empty.html`; `dashboard.md` |
| 4.0 | alert | the score dropped, see flow 4 | `dashboard-alert.html`, to 4.2 | `design/dashboard-alert.html` |
| 4.1 | open, no score, no data yet | as on 4.0; past closed cycles stay in the trend | `team-pulse-open.html`, `-empty.html`, `-nodata.html` | the same files; `team-pulse.md` |
| 6.0 | empty, pending, open | no members; invites not accepted; the cycle runs | `team-roster-empty.html`, `-pending.html`, `-open.html` | the same files; `team-roster.md` |

### Edge cases

| Case | Behaviour | Source |
|---|---|---|
| The same address fails twice | the row stays with its reason; skipping is always possible | `invite-send-error.md` |
| Invites failed and the operator skips | back to 3.2; the link and the code still work | `design/invite-send-error.html`; `invite-send-error.md` |
| Nobody was invited | "Invite later" ends at 4.0 `dashboard-first-noinvite.html`, whose action is "Invite the team"; with invites it is `dashboard-first.html` | `design/onboarding-invite.html`; D-49 |
| A cycle closed with too few answers | the screen leads to 5.2, and by a quiet link to 6.0; from 6.0 the invite can be sent again (`team-roster-manage.html`) | `design/dashboard-empty.html`, `design/team-roster-pending.html`; `flows.md` |
| The team cannot reach the minimum at all | **no screen.** The flow explains the limit, offers to invite more, and ends honestly if that is impossible | `flows.md` |

### Validation

| Form | Field | Rule | Message | Source |
|---|---|---|---|---|
| 2.0 | email | a valid address; **no screen** for a malformed one | mc: none yet, order it from Voice | `signup.md` |
| 2.0 | email | no account yet | mc: signup-error.html / Error | `design/signup-error.html`; `signup.md` |
| 2.0 | password | at least the length named in the helper text of the field | mc: signup-error.html / Error | `design/signup-error.html` |
| 3.0 | name, size | both required | none: the button waits | `onboarding-company.md` |
| 3.2, 6.0 | email | deliverable; the reason stands under the address | mc: invite-send-error.html | `design/invite-send-error.html` |

## Flow 2. The private check-in (Yemi)

`checkin-entry` → `checkin-privacy` → `checkin-questions` → `checkin-questions-loading` → `checkin-complete`

No account, no navigation: the token in the link is the access. The whole path is meant to take less than half a minute.

### Steps

| # | Screen | Action | Leads to | Source |
|---|---|---|---|---|
| 1 | 10.0 `checkin-entry.html` | open the link and start, or enter the join code | 10.1 | `design/checkin-entry.html`; `checkin-entry.md` |
| 2 | 10.1 `checkin-privacy.html` | read how the answer is protected; open what the manager sees (component disclosure) | stays, then 10.2 | `design/checkin-privacy.html`; `flows.md` |
| 2a | 10.1 | leave without answering | nothing is recorded | `design/checkin-privacy.html` |
| 2b | 10.1 | after leaving | `checkin-left.html`: the tab can be closed; a way back while the check-in is open | `design/checkin-left.html`; D-52 |
| 3 | 10.2 `checkin-questions.html` | answer one to three questions, send; the button waits, disabled, until there is an answer | `checkin-questions-loading.html` | `design/checkin-questions.html`; `checkin-questions.md` |
| 4 | 10.2 sending | none | 10.3, or 10.6 when it fails | `design/checkin-questions-loading.html`; `flows.md` |
| 5 | 10.3 `checkin-complete.html` | none, the tab can be closed | the end; the employee is never shown a score | `design/checkin-complete.html`; `checkin-complete.md` |

### States

| Node | State | When | What is there | Source |
|---|---|---|---|---|
| 10.0 | checking the link | the token is validated | **no screen**; a short wait before routing | `checkin-entry.md` |
| 10.2 | several questions | the operator chose two or three | progress moves, going back keeps the answer; **no screen**, the prototype shows one question | `checkin-questions.md` |
| 10.2 | slider | the operator chose that answer type | **no screen** and no component: order it for the system first | `checkin-questions.md` |
| 10.2 | sending | the answers are sent | `checkin-questions-loading.html`; no second submit | `design/checkin-questions-loading.html`; `checkin-questions.md` |
| 10.4 | expired or invalid | the cycle closed, or the link is broken | `checkin-expired.html`; a fresh code is accepted there | `design/checkin-expired.html`; `checkin-expired.md` |
| 10.5 | already answered | the same link again in the same cycle | `checkin-already.html`; nothing is counted twice, the earlier answer is not shown | `design/checkin-already.html`; `checkin-already.md` |
| 10.6 | sending failed | network or server | `checkin-submit-error.html`; the retry sends the kept answers | `design/checkin-submit-error.html`; `checkin-submit-error.md` |

### Edge cases

| Case | Behaviour | Source |
|---|---|---|
| Sending keeps failing | the answers wait in the browser of that device only, until they are sent or the cycle closes, and are then erased; the same link brings the person back to them | `checkin-submit-error.md`; D-39 |
| The program ended while the cycle is open | the link works to the end of the cycle and the cycle is scored | D-39 |
| The person does not believe the promise | they can open what the manager sees and return; leaving is allowed, nothing is recorded | `flows.md`; `design/checkin-privacy.html` |

### Validation

| Form | Field | Rule | Message | Source |
|---|---|---|---|---|
| 10.0, 10.4 | join code | a valid code of an open cycle; **no screen** for a wrong one | mc: none yet, order it from Voice | `checkin-entry.md` |

## Flow 3. Showing the owner that it works (Priya to Marcus)

`dashboard` → `share-owner` → `invite-owner` → `upgrade` → `invite-owner-sent` → `owner-digest` → `owner-dashboard`

### Steps

| # | Screen | Action | Leads to | Source |
|---|---|---|---|---|
| 1 | 4.0 `dashboard.html` | share with the owner | 7.0 | `design/dashboard.html`; `flows.md` |
| 2 | 7.0 `share-owner.html` | see exactly what the owner will see, go on | 7.1 | `design/share-owner.html`; `share-owner.md` |
| 3 | 7.1 `invite-owner.html` | the email of the owner; on Free, read what Free covers and what Starter costs for this team, then upgrade and invite | 7.2 | `design/invite-owner.html`; `invite-owner.md` |
| 3a | 7.0 and 7.1 on a paid plan | send the invite | straight to the confirmation; nothing is sold a second time. `design/_nav.js` changes the page when the plan is a paid one | `invite-owner.md`; `flows.md`; D-55 |
| 4 | 7.2 `upgrade.html`, dialog | seats, filled in from the size of the team, and card, pay | the confirmation, or 7.3 | `design/upgrade.html`; `upgrade.md` |
| 4a | 7.2 | stay on Free, close, Esc, the ground behind | the page 7.2 was opened from, nothing is charged; paid from 4.0, 4.1 or 8.1, the same page on the new plan, and only 7.1 has an invite to send (D-55) | `design/upgrade.html`; `upgrade.md` |
| 5 | 7.1 `invite-owner-sent.html` | back to the dashboard | 4.0 | `design/invite-owner-sent.html` |
| 5a | 7.1 | preview the owner dashboard | `owner-dashboard-preview.html`, named a preview, with the way back to 4.0. The operator never enters 9.0 itself | `design/owner-dashboard-preview.html`; `owner-dashboard.md` |
| 6 | 9.2 `owner-digest.html`, email | open the dashboard | 9.0 | `design/owner-digest.html`; `owner-digest.md` |
| 7 | 9.0 `owner-dashboard.html` | read: score, trend, share who answered, what is never shown | the end | `design/owner-dashboard.html`; `flows.md` |

### States

| Node | State | When | What is there | Source |
|---|---|---|---|---|
| 7.0 | owner already has access | invited before | `share-owner-access.html`; "Revoke access" asks first, `share-owner-revoke.html`, and then the plan stays | `design/share-owner-access.html`; D-49 |
| 7.0 | no score yet | no closed cycle with enough answers | **no screen**; sharing is allowed, the owner sees the waiting state | `share-owner.md` |
| 7.1 | sending | the invite goes out | **no screen**; by the common rule for a running action | `invite-owner.md` |
| 7.2 | seats changed | the number is edited | the total is counted again; never fewer seats than people on the team, and on Starter never more than 50 | `upgrade.md` |
| 7.2 | paying | the charge runs | **no screen**; inputs lock, leaving is possible until the charge is submitted | `upgrade.md` |
| 7.3 | declined | the card fails, once or again | `payment-failed.html`; retry to 7.2, or stay on Free to 4.0 | `design/payment-failed.html`; `payment-failed.md` |
| 9.0 | no score yet | no closed cycle with enough answers | `owner-dashboard-empty.html`; the privacy part stays | `design/owner-dashboard-empty.html`; `owner-dashboard.md` |
| 9.0, 9.2, 4.1, 7.0 | falling | the score dropped | the drop said plainly: `owner-dashboard-dip.html`, `owner-digest-dip.html`, `team-pulse-dip.html`, `share-owner-dip.html` | D-49 |
| 9.0 | access ended | revoked, or the plan went down | **no screen**; a plain sentence, no data | `owner-dashboard.md` |
| 9.2 | no score this month | too few answers | **no screen**; the email says so, without a partial number | `owner-digest.md` |

### Edge cases

| Case | Behaviour | Source |
|---|---|---|
| The owner has not opened anything | **no screen.** The flow asks for a state with a way to send the digest again | `flows.md` |
| The company moves to a plan smaller than its team | never refused. The current plan runs to the end of the paid month; after that no new check-in starts until the roster fits the plan; one already open runs to its end; nobody is removed automatically | D-41; `design/settings-plan-downgrade.html` |
| A company on Free has more than 10 people on its roster | the rule of the move to Free: an open check-in runs to its end, no new one starts until the roster fits or the plan is a paid one, nobody is removed. 3.2 says it before the first invite | D-41; `design/onboarding-invite.html`; `design/kit/docs/audit-rounds.md`, R55 |
| Usage is near the limit of seats | a gentle prompt, never a block; **no screen** | `settings-plan.md` |
| Does the owner take a seat | no: a seat is a person on the roster | D-39; mc: help.html |

### Validation

| Form | Field | Rule | Message | Source |
|---|---|---|---|---|
| 7.1 | email of the owner | a valid address; **no screen** for a wrong one | mc: invite-owner.html, "Enter a valid email so the invite reaches your owner." | `invite-owner.md` |
| 7.2 | card | checked by the payment provider; a refusal is 7.3 | mc: payment-failed.html | `design/payment-failed.html`; `payment-failed.md` |

## Flow 4. The early warning (Priya)

`dashboard-alert` → `threshold-alert` → `program-detail` or `team-pulse`

### Steps

| # | Screen | Action | Leads to | Source |
|---|---|---|---|---|
| 1 | none | a cycle closes, the aggregate is computed | too few answers: no score and no alert; otherwise step 2 | `flows.md`; `threshold-alert.md` |
| 2 | none | compare with the cycles before | the alert is on when two closed cycles in a row are each lower than the one before, one point or more in all. A hypothesis, to be tuned on the first teams | D-39 |
| 3 | 4.0 `dashboard.html` | no alert | nothing is asked of the operator | `flows.md` |
| 4 | 4.0 `dashboard-alert.html` | see what changed | 4.2 | `design/dashboard-alert.html` |
| 5 | 4.2 `threshold-alert.html` | copy the ready message to the team | stays; the message is sent outside Brio | `design/threshold-alert.html` |
| 5a | 4.2 | open the program, or the full pulse | 5.1, or 4.1 | `design/threshold-alert.html`; `threshold-alert.md` |

### States

| Node | State | When | What is there | Source |
|---|---|---|---|---|
| 4.0, 4.1 | the word beside the score | always with a score | the word of a drop only while the alert is on, otherwise the word of a steady team. The bands themselves are set by the product owner before launch | D-39; `design/dashboard-alert.html`, `design/dashboard.html` |
| 4.2 | recovered | the score came back | `threshold-alert-recovered.html`; the record is kept | `design/threshold-alert-recovered.html`; `threshold-alert.md` |
| 4.2 | loading, error or unknown id | the page resolves, fails | `threshold-alert-loading.html`, `threshold-alert-error.html` | the same files; `threshold-alert.md` |

### Edge cases

| Case | Behaviour | Source |
|---|---|---|
| The operator ignores the alert once | a weekly digest to the operator brings it up again; the email has **no screen** | `flows.md` |
| The operator keeps ignoring it | the flow ends here, as a dead end; no further reminder is specified | `flows.md` |

There is nothing to validate in this flow.

## Outside the four flows

Nodes no flow passes through, and whose behaviour cannot be read from the look.

| Node | Behaviour | Source |
|---|---|---|
| 2.1 Log in | one message for a wrong pair, both fields marked, never which of the two is wrong; success to 4.0 | `design/login-error.html`; `login.md` |
| 2.2 Link sent | sending again waits one minute, then says it was sent; **no screen** for either | `magic-link-sent.md`; D-39 |
| 2.2 Link sent, from sign up | the link opens 3.0, and the way back is 2.0 | `design/magic-link-sent.html`; D-52 |
| 2.0 Sign up, from a plan | the plan chosen on 1.0 or 0.0 is named; the account starts on Free and nothing is charged | `design/signup.html`; D-52 |
| 3.2, 6.0 An invite | sent, the page says to which address, and 6.0 lists the person as Invited | `design/onboarding-invite-sent.html`, `design/team-roster-sent.html`; D-52 |
| 4.0, 4.1 On Free | the score of the last check-in, no trend and no comparison with last week | `design/dashboard-free.html`, `design/team-pulse-free.html`; D-52 |
| 5.2, 8.2 Preview of the check-in | labelled, answers can be pressed, nothing is sent or recorded | `design/checkin-preview.html`; D-52 |
| 9.2 Email settings | "Unsubscribe" stops the digest at once and the page says so; the same switch turns it on again; the access to 9.0 does not change | `design/owner-email.html`; D-52 |
| 2.3 Link expired | the stale magic link; a new one is asked for at 2.1. A stale reset link has a state of its own on 2.4 and leads to the reset request | `design/link-expired.html`, `design/reset-password-error.html` |
| 2.4 Reset, the request | "Forgot password?" on 2.1 opens it, and so does "Request a new link" on a stale reset link; an email already typed on 2.1 is filled in, can be edited and never stands in the URL; it is checked on submit; sent, the same sentence is said for every address, with or without an account; the way forward is the link in the email. A new link cancels the older one. A sending that fails keeps the form, **no screen**, mc: reset-password-request.html, "Sending failed". Sending again follows the row of 2.2, **no screen** for the wait | `design/reset-password-request.html`, `design/reset-password-request-error.html`, `design/reset-password-request-loading.html`, `design/reset-password-request-sent.html`; `reset-password.md`, `login.md`, `magic-link-sent.md`; D-39, D-42 |
| 2.4 Reset | the requirements are ticked while typing; "Show" shows both the text and the word "Hide"; the two entries differ or the password is a weak one, **no screen**; success logs other devices out and leads to 2.1 | `design/reset-password.html`, `design/reset-password-success.html`; `reset-password.md` |
| 5.1 Program | draft: finish the setup; every program of the library has a draft of its own; active: edit or end; after a saved change the same page says so; ended: no new check-ins go out, one already open still runs to its close; results, or start again through 5.2 | `design/program-detail-draft.html`, `design/program-detail.html`, `design/program-detail-saved.html`, `design/program-detail-ended.html`; `program-detail.md` |
| 5.1 End program | asked in a dialog; future cycles stop, the open one runs to its end and is scored; no undo | `design/program-detail-end.html`; D-39 |
| 5.2 Check-in setup | one to three questions, the fourth cannot be chosen; the days are said and not chosen; from a draft or an ended program saving also starts it, and the first check-in goes out at once, or on the next Monday when the start falls on a Friday or a weekend; from an active one the change applies from the next cycle, and 5.1 says so | `design/check-in-setup.html`, `design/program-detail-saved.html`; `check-in-setup.md` |
| 6.1 Manage | opens the person it stands beside. Invited: send again, copy, revoke. Active: copy, remove. Revoking and removing are confirmed inside the same dialog; then 6.0 says what was done. Past answers of a removed person stay in the team score, and the seat leaves the next invoice | `design/team-roster-manage.html`, `-revoke.html`, `-member.html`, `-remove.html`; D-51 |
| 6.0 the status of a person | "Regenerate code" asks first, then makes a new join code and stops the old one and its link at once; an invite sent by email carries a link of its own and keeps working (`checkin-expired.md`, the token); "Active" is set by opening the invite, never by an answer, and the list changes on Mondays only, for everyone at once | `design/team-roster.html`, `design/team-roster-code.html`; D-51, D-56 |
| 9.0 the way in and out | the owner has no password: the invite email opens `owner-welcome.html`, then 9.0; "Log out" leads to `login-owner.html`, which sends a link; the role of the address decides whether the link opens 4.0 or 9.0 | `design/owner-invite.html`, `design/owner-welcome.html`; D-51 |
| 7.1, 9.0 An invite of the owner older than 7 days | the link leads to `login-owner.html`, where a new one is asked for; **no screen** says that the old one has ended | `design/owner-invite.html`; D-59 |
| 8.4 A link for a new email older than 15 minutes | the link leads to 8.4; the old email stays valid and the change can be sent again; **no screen** says it | `design/settings-account-email-sent.html`; D-59 |
| 3.1 another program | `onboarding-library.html`, inside the wizard; a choice returns to 3.1 | D-51 |
| 8.1 Change of plan | asked in a dialog. "Change plan" opens the next plan up, the list beside it opens any other; the size of a plan is who it is made for, not a minimum. The change starts with the next paid month and nothing is charged before; from Free the way up is 7.2, to Starter and to Growth, charged at once (D-55). On Growth there is no plan above, so there is no "Change plan"; the list opens a move down to Starter or to Free, by the same rule. With a change already planned, refusing another one keeps the first. While it runs both buttons are disabled; when it fails the current plan is kept; accepted, it is said on 8.1 with its date and can be taken back. Running and failed are drawn on the move to Growth and hold for every plan | `design/settings-plan-confirm.html`, `design/settings-plan-downgrade.html`, `design/settings-plan-loading.html`, `design/settings-plan-error.html`, `design/settings-plan-scheduled.html`, `design/settings-plan-scheduled-free.html`, `design/settings-plan-growth.html` and its four states; `settings-plan.md`; D-41, D-56 |
| 8.1 From Growth to Starter, more than 50 people | the move is allowed and 50 seats are paid for, the people Starter covers; new check-ins stop until the roster has 50 people or fewer | `design/settings-plan-growth-starter.html`; D-41, D-57 |
| 8.1 Starter and the person number 51 | an open check-in runs to its end; new ones wait until the team is 50 or fewer, or the plan is Growth. Nobody is removed. Brio prompts for a change of plan | `design/settings-plan.html`; D-59 |
| 8.1 A second change before the date | the last choice counts and replaces the one that waits; the dialog adds one sentence about it | mc: settings-plan-confirm.html, "Dialog, replaced"; D-42 |
| 8.1 After the move to Free | past trends and the owner dashboard are kept and hidden; a paid plan shows them again. How long they are kept belongs to question 2 below | `design/settings-plan-downgrade.html`; D-42 |
| 8.3 Notifications | reminders go on Thursday, to everyone and never by who has answered (D-49); every change saves in place; the owner digest is disabled with a reason while there is no owner, **no screen** for that | `settings-notifications.md` |
| 8.4 Delete account | ends at once the plan (no further charges), the access of the owner and an open check-in (D-49); the button waits for the word asked for; success leads to 2.1, which says that the account and the company data are deleted. | `design/settings-account-delete.html`, `design/login-deleted.html`; `settings-account.md` |
| 8.4 Name, email, password | "Save" wakes when the name has changed and is not empty, and says "Saved." in place. A new email waits: the old one logs in until the link sent to the new one is opened; the change can be sent again or taken back. "Change" of a password sends the link of 2.4 to the current email and does not ask for the old password, because a person who logs in with a link may have none | `design/settings-account-email.html`, `-email-error.html`, `-email-sent.html`, `-email-changed.html`, `-password.html`, `-password-sent.html`; `settings-account.md`; D-56 |
| 8.1 Invoices | "Download" gives the invoice of its row as a PDF. The one in the prototype says that it is a sample | `design/settings-plan.html`; D-56 |
| 11.0 Not found | the public page; inside the app the same page with the app bar, **no screen** | `design/not-found.html`; `not-found.md` |
| 1.3 Contact | name, valid email and message are required; after an error the form stays filled | `design/contact-error.html`; `contact.md` |
| 11.3 Cookies | nothing optional loads before a choice; the choice can be reopened from the footer; the opt-out for US states has **no screen** | `design/cookie-consent.html`; `cookie-consent.md` |

**What runs in the prototype runs from `design/_nav.js`,** the script of the panel beside the screen, because a coloured file carries no script. In the application it belongs to its screens. The panel itself is not part of the product.

- **The state goes with the person** (D-55): the week (steady, dipping, open, first, ended), the plan, a planned change, the access of the owner and the address typed for them, the people taken off the team, the email and the name of 8.4, the join code. Logging out and in keeps it; a guest on 0.0, a new account and an employee start from nothing. A tab, a way back and a link of the settings lead to the page of the same state. The application knows it from its data. **The program is not among them:** the wizard and 5.2 accept any of the four, and the dashboard, 5.0 and 5.1 always show Steady Weeks at work (D-59).
- **Back in the browser** never brings back what an act has ended: a cancelled change, a plan already paid, an email already confirmed. The page of what is true now opens instead (D-59).
- **A team in the prototype has 18 people.** Another number of seats bought on 7.2 stands on 7.2 and 8.1 and for the whole team there; 6.0 keeps its 18 names.
- **Buttons that wait:** 3.0, 8.4, 10.2, and the setup of 5.2 with its three questions.
- **Counting and choosing:** the total of 7.2 with its seats, the prices of 0.0 and 1.0 with their slider, the search of 1.4, the consent words of 11.3, the digest switch of 9.2.
- **Answers to a press:** Copy says "Copied" only when the text is on the clipboard; Show and Hide on a password; Enter in a field presses the main button of its form; Resend says where the link went; Download gives a PDF.
- **Forms with a check:** 1.3, the invite by email on 3.2 and 6.0, the new email of 8.4.
- **Kept between pages:** the program chosen on 0.0 as far as 3.1, the questions ticked on 5.2 while the preview is open, the home a logged-in person returns to.

## Not decided

Two questions stay open on purpose. They need facts that do not exist yet, and a person with the right to answer.

| # | Question | Who answers | Before |
|---|---|---|---|
| 1 | How is a second answer recognised, and an answer found when a person asks to delete it, without tying a name to an answer? The two promises pull in opposite directions | engineering and a lawyer together | any answer is collected |
| 2 | Where data is stored, how long it and its backups live, the hidden history of a company on Free included, encryption, who has access | the product owner, a lawyer, engineering | launch; 1.1 and 1.6 stay silent about it until then |

**Handed over as a list, not drawn:** every row above marked "no screen". An older list of the same screens stands in `design/kit/docs/history.md`, "Questions of the subagents".

## Roll call

Flows in `flows.md`: 4. Described: 4. Deliberately not: 0.
