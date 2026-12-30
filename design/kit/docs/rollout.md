# Rollout: estimate, batches, contract, journal (stage 12)

*The system dresses the screens that are still grey. Nothing is drawn here. Shown on `design/overview.html`, section Rollout. The parent session keeps this file; a subagent reads it and never writes it.*

## Estimate

99 state pages in 47 nodes. 25 are in colour, 74 are left: 69 of the MVP and 5 marked LATER. No node is without a grey original. This table is also the only readable map from a screen to its IA node; stage 13 reads it too.

*Those are the numbers of the day the stage began. Today the table holds 152 pages in the same 47 nodes: the 99, and 53 drawn straight in `design/` later. The 53 have no grey file and carry "after" in the last column (counted on 29 December 2026).*

| Node | File, the same name in `wireframes/` and `design/` | State | IA node | Batch |
|---|---|---|---|---|
| 0.0 Home | `index.html` | Base (guest) | `ia/docs/pages/home.md` | in colour |
| 0.0 Home | `home-operator.html` | Returning operator | `ia/docs/pages/home.md` | 7 |
| 0.0 Home | `home-owner.html` | Owner | `ia/docs/pages/home.md` | 7 |
| 1.0 Pricing | `pricing.html` | Default | `ia/docs/pages/pricing.md` | 7 |
| 1.1 Security and privacy | `security-privacy.html` | Default | `ia/docs/pages/security-privacy.md` | 7 |
| 1.2 About | `about.html` | Default | `ia/docs/pages/about.md` | 8 |
| 1.3 Contact / Support | `contact.html` | Default | `ia/docs/pages/contact.md` | in colour |
| 1.3 Contact / Support | `contact-error.html` | Error | `ia/docs/pages/contact.md` | 8 |
| 1.3 Contact / Support | `contact-sent.html` | Sent | `ia/docs/pages/contact.md` | in colour |
| 1.4 Help / FAQ | `help.html` | Default | `ia/docs/pages/help.md` | 8 |
| 1.5 Category / segment landing | `segment-landing.html` | Default | `ia/docs/pages/segment-landing.md` | 8 |
| 1.6 Legal documents | `legal.html` | Default | `ia/docs/pages/legal.md` | 7 |
| 2.0 Sign up | `signup.html` | Default | `ia/docs/pages/signup.md` | in colour |
| 2.0 Sign up | `signup-error.html` | Error | `ia/docs/pages/signup.md` | in colour |
| 2.0 Sign up | `signup-loading.html` | Submitting | `ia/docs/pages/signup.md` | 2, in colour |
| 2.1 Log in | `login.html` | Default | `ia/docs/pages/login.md` | 3 |
| 2.1 Log in | `login-error.html` | Error | `ia/docs/pages/login.md` | 3 |
| 2.1 Log in | `login-loading.html` | Loading | `ia/docs/pages/login.md` | 3 |
| 2.1 Log in | `login-deleted.html` | After the account is deleted | `ia/docs/pages/login.md` | after |
| 2.1 Log in | `login-owner.html` | The owner logged out | `ia/docs/pages/login.md` | after |
| 2.2 Magic-link sent | `magic-link-sent.html` | Link sent | `ia/docs/pages/magic-link-sent.md` | 3 |
| 2.3 Invalid or expired link | `link-expired.html` | Expired | `ia/docs/pages/link-expired.md` | 3 |
| 2.4 Reset password | `reset-password-request.html` | Request | `ia/docs/pages/reset-password.md` | after |
| 2.4 Reset password | `reset-password-request-error.html` | Request, email not valid | `ia/docs/pages/reset-password.md` | after |
| 2.4 Reset password | `reset-password-request-loading.html` | Request, sending | `ia/docs/pages/reset-password.md` | after |
| 2.4 Reset password | `reset-password-request-sent.html` | Request, link sent | `ia/docs/pages/reset-password.md` | after |
| 2.4 Reset password | `reset-password.html` | Default | `ia/docs/pages/reset-password.md` | 3 |
| 2.4 Reset password | `reset-password-error.html` | Error | `ia/docs/pages/reset-password.md` | 3 |
| 2.4 Reset password | `reset-password-loading.html` | Loading | `ia/docs/pages/reset-password.md` | 3 |
| 2.4 Reset password | `reset-password-success.html` | Success | `ia/docs/pages/reset-password.md` | 3 |
| 3.0 Company setup | `onboarding-company.html` | Default | `ia/docs/pages/onboarding-company.md` | 2, in colour |
| 3.0 Company setup | `onboarding-company-error.html` | Save failed | `ia/docs/pages/onboarding-company.md` | 2, in colour |
| 3.0 Company setup | `onboarding-company-loading.html` | Saving | `ia/docs/pages/onboarding-company.md` | 2, in colour |
| 3.1 First program confirm | `onboarding-program.html` | Resolved | `ia/docs/pages/onboarding-program.md` | 2, in colour |
| 3.1 First program confirm | `onboarding-program-loading.html` | Pre-select | `ia/docs/pages/onboarding-program.md` | 2, in colour |
| 3.1 First program confirm | `onboarding-program-error.html` | Pre-select failed | `ia/docs/pages/onboarding-program.md` | 2, in colour |
| 3.1 First program confirm | `onboarding-library.html` | Choose another program | `ia/docs/pages/onboarding-program.md` | after |
| 3.2 Invite team | `onboarding-invite.html` | Default | `ia/docs/pages/onboarding-invite.md` | 2, in colour |
| 3.2 Invite team | `onboarding-invite-loading.html` | Sending | `ia/docs/pages/onboarding-invite.md` | 2, in colour |
| 3.2 Invite team | `onboarding-invite-sent.html` | Sent | `ia/docs/pages/onboarding-invite.md` | after |
| 3.3 Invite-send error | `invite-send-error.html` | Error shown | `ia/docs/pages/invite-send-error.md` | 2, in colour |
| 4.0 Dashboard | `dashboard.html` | Score ready | `ia/docs/pages/dashboard.md` | in colour |
| 4.0 Dashboard | `dashboard-empty.html` | Pre-minimum-N | `ia/docs/pages/dashboard.md` | in colour |
| 4.0 Dashboard | `dashboard-open.html` | Cycle open | `ia/docs/pages/dashboard.md` | in colour |
| 4.0 Dashboard | `dashboard-loading.html` | Loading | `ia/docs/pages/dashboard.md` | in colour |
| 4.0 Dashboard | `dashboard-error.html` | Error | `ia/docs/pages/dashboard.md` | in colour |
| 4.0 Dashboard | `dashboard-noprogram.html` | No program | `ia/docs/pages/dashboard.md` | in colour |
| 4.0 Dashboard | `dashboard-alert.html` | Threshold alert | `ia/docs/pages/dashboard.md` | in colour |
| 4.0 Dashboard | `dashboard-first.html` | First week | `ia/docs/pages/dashboard.md` | after |
| 4.0 Dashboard | `dashboard-first-noinvite.html` | First week, nobody invited | `ia/docs/pages/dashboard.md` | after |
| 4.0 Dashboard | `dashboard-shared.html` | Owner has access | `ia/docs/pages/dashboard.md` | after |
| 4.0 Dashboard | `dashboard-free.html` | On Free, no trend | `ia/docs/pages/dashboard.md` | after |
| 4.1 Team pulse detail | `team-pulse.html` | Default | `ia/docs/pages/team-pulse.md` | 1, in colour |
| 4.1 Team pulse detail | `team-pulse-empty.html` | Minimum-N not met | `ia/docs/pages/team-pulse.md` | 1, in colour |
| 4.1 Team pulse detail | `team-pulse-open.html` | Cycle open | `ia/docs/pages/team-pulse.md` | 1, in colour |
| 4.1 Team pulse detail | `team-pulse-loading.html` | Loading | `ia/docs/pages/team-pulse.md` | 1, in colour |
| 4.1 Team pulse detail | `team-pulse-error.html` | Error | `ia/docs/pages/team-pulse.md` | 1, in colour |
| 4.1 Team pulse detail | `team-pulse-nodata.html` | First run | `ia/docs/pages/team-pulse.md` | 1, in colour |
| 4.1 Team pulse detail | `team-pulse-dip.html` | Dipping | `ia/docs/pages/team-pulse.md` | after |
| 4.1 Team pulse detail | `team-pulse-free.html` | On Free, no trend | `ia/docs/pages/team-pulse.md` | after |
| 4.2 Threshold alert detail | `threshold-alert.html` | Default | `ia/docs/pages/threshold-alert.md` | 1, in colour |
| 4.2 Threshold alert detail | `threshold-alert-error.html` | Error | `ia/docs/pages/threshold-alert.md` | 1, in colour |
| 4.2 Threshold alert detail | `threshold-alert-loading.html` | Loading | `ia/docs/pages/threshold-alert.md` | 1, in colour |
| 4.2 Threshold alert detail | `threshold-alert-recovered.html` | Recovered | `ia/docs/pages/threshold-alert.md` | 1, in colour |
| 5.0 Program library | `program-library.html` | Default | `ia/docs/pages/program-library.md` | in colour |
| 5.0 Program library | `program-library-empty.html` | Empty | `ia/docs/pages/program-library.md` | in colour |
| 5.0 Program library | `program-library-error.html` | Error | `ia/docs/pages/program-library.md` | 4 |
| 5.0 Program library | `program-library-loading.html` | Loading | `ia/docs/pages/program-library.md` | 4 |
| 5.1 Program detail / manage | `program-detail.html` | Default | `ia/docs/pages/program-detail.md` | 4 |
| 5.1 Program detail / manage | `program-detail-saved.html` | Change saved | `ia/docs/pages/program-detail.md` | after |
| 5.1 Program detail / manage | `program-detail-draft.html` | Draft | `ia/docs/pages/program-detail.md` | 4 |
| 5.1 Program detail / manage | `program-detail-draft-move.html` | Draft of Move More | `ia/docs/pages/program-detail.md` | after |
| 5.1 Program detail / manage | `program-detail-draft-money.html` | Draft of Money Calm | `ia/docs/pages/program-detail.md` | after |
| 5.1 Program detail / manage | `program-detail-draft-ties.html` | Draft of Team Ties | `ia/docs/pages/program-detail.md` | after |
| 5.1 Program detail / manage | `program-detail-end.html` | End dialog | `ia/docs/pages/program-detail.md` | 4 |
| 5.1 Program detail / manage | `program-detail-ended.html` | Ended | `ia/docs/pages/program-detail.md` | 4 |
| 5.1 Program detail / manage | `program-detail-error.html` | Error | `ia/docs/pages/program-detail.md` | 4 |
| 5.1 Program detail / manage | `program-detail-loading.html` | Loading | `ia/docs/pages/program-detail.md` | 4 |
| 5.1 Program detail / manage | `program-detail-notfound.html` | Not found | `ia/docs/pages/program-detail.md` | 4 |
| 5.2 Check-in setup | `check-in-setup.html` | Default | `ia/docs/pages/check-in-setup.md` | 4 |
| 5.2 Check-in setup | `check-in-setup-error.html` | Error | `ia/docs/pages/check-in-setup.md` | 4 |
| 5.2 Check-in setup | `check-in-setup-loading.html` | Loading | `ia/docs/pages/check-in-setup.md` | 4 |
| 5.2 Check-in setup | `checkin-preview.html` | Preview of the check-in | `ia/docs/pages/check-in-setup.md` | after |
| 6.0 Team roster | `team-roster.html` | Has members | `ia/docs/pages/team-roster.md` | in colour |
| 6.0 Team roster | `team-roster-empty.html` | No members | `ia/docs/pages/team-roster.md` | 5 |
| 6.0 Team roster | `team-roster-pending.html` | Pending invites | `ia/docs/pages/team-roster.md` | 5 |
| 6.0 Team roster | `team-roster-sent.html` | Invite sent | `ia/docs/pages/team-roster.md` | after |
| 6.0 Team roster | `team-roster-open.html` | Open cycle | `ia/docs/pages/team-roster.md` | 5 |
| 6.0 Team roster | `team-roster-loading.html` | Loading | `ia/docs/pages/team-roster.md` | 5 |
| 6.0 Team roster | `team-roster-error.html` | Error | `ia/docs/pages/team-roster.md` | 5 |
| 6.0 Team roster | `team-roster-manage.html` | Manage dialog | `ia/docs/pages/team-roster.md` | in colour |
| 6.0 Team roster | `team-roster-revoke.html` | Revoke an invite, dialog | `ia/docs/pages/team-roster.md` | after |
| 6.0 Team roster | `team-roster-member.html` | Manage a member, dialog | `ia/docs/pages/team-roster.md` | after |
| 6.0 Team roster | `team-roster-remove.html` | Remove a member, dialog | `ia/docs/pages/team-roster.md` | after |
| 6.0 Team roster | `team-roster-code.html` | Regenerate the join code, dialog | `ia/docs/pages/team-roster.md` | after |
| 7.0 Share with owner | `share-owner.html` | Default | `ia/docs/pages/share-owner.md` | in colour |
| 7.0 Share with owner | `share-owner-dip.html` | Dipping team | `ia/docs/pages/share-owner.md` | after |
| 7.0 Share with owner | `share-owner-access.html` | Owner has access | `ia/docs/pages/share-owner.md` | after |
| 7.0 Share with owner | `share-owner-revoke.html` | Revoke access, dialog | `ia/docs/pages/share-owner.md` | after |
| 7.1 Invite owner + upgrade | `invite-owner.html` | Default | `ia/docs/pages/invite-owner.md` | 6 |
| 7.1 Invite owner + upgrade | `invite-owner-sent.html` | Sent | `ia/docs/pages/invite-owner.md` | 6 |
| 7.2 Upgrade / paywall | `upgrade.html` | Default | `ia/docs/pages/upgrade.md` | 6 |
| 7.3 Payment failed | `payment-failed.html` | Payment failed | `ia/docs/pages/payment-failed.md` | 6 |
| 8.0 Settings shell | `settings.html` | Default | `ia/docs/pages/settings.md` | 5 |
| 8.1 Plan / subscription | `settings-plan.html` | Default | `ia/docs/pages/settings-plan.md` | 5 |
| 8.1 Plan / subscription | `settings-plan-free.html` | On Free | `ia/docs/pages/settings-plan.md` | after |
| 8.1 Plan / subscription | `settings-plan-confirm.html` | Confirm | `ia/docs/pages/settings-plan.md` | after |
| 8.1 Plan / subscription | `settings-plan-loading.html` | Changing | `ia/docs/pages/settings-plan.md` | after |
| 8.1 Plan / subscription | `settings-plan-error.html` | Change failed | `ia/docs/pages/settings-plan.md` | after |
| 8.1 Plan / subscription | `settings-plan-downgrade.html` | Confirm, down to Free | `ia/docs/pages/settings-plan.md` | after |
| 8.1 Plan / subscription | `settings-plan-scheduled.html` | Change scheduled | `ia/docs/pages/settings-plan.md` | after |
| 8.1 Plan / subscription | `settings-plan-scheduled-free.html` | Change to Free scheduled | `ia/docs/pages/settings-plan.md` | after |
| 8.1 Plan / subscription | `settings-plan-growth.html` | On Growth | `ia/docs/pages/settings-plan.md` | after |
| 8.1 Plan / subscription | `settings-plan-growth-starter.html` | Growth, confirm, down to Starter | `ia/docs/pages/settings-plan.md` | after |
| 8.1 Plan / subscription | `settings-plan-growth-free.html` | Growth, confirm, down to Free | `ia/docs/pages/settings-plan.md` | after |
| 8.1 Plan / subscription | `settings-plan-growth-scheduled-starter.html` | Growth, change to Starter scheduled | `ia/docs/pages/settings-plan.md` | after |
| 8.1 Plan / subscription | `settings-plan-growth-scheduled-free.html` | Growth, change to Free scheduled | `ia/docs/pages/settings-plan.md` | after |
| 8.2 Privacy center | `settings-privacy.html` | Default | `ia/docs/pages/settings-privacy.md` | 5 |
| 8.3 Notifications | `settings-notifications.html` | Default | `ia/docs/pages/settings-notifications.md` | 5 |
| 8.4 Account settings | `settings-account.html` | Default | `ia/docs/pages/settings-account.md` | 5 |
| 8.4 Account settings | `settings-account-email.html` | Change the email, dialog | `ia/docs/pages/settings-account.md` | after |
| 8.4 Account settings | `settings-account-email-error.html` | New email not valid | `ia/docs/pages/settings-account.md` | after |
| 8.4 Account settings | `settings-account-email-sent.html` | New email waits to be confirmed | `ia/docs/pages/settings-account.md` | after |
| 8.4 Account settings | `settings-account-email-changed.html` | Email changed | `ia/docs/pages/settings-account.md` | after |
| 8.4 Account settings | `settings-account-password.html` | Change the password, dialog | `ia/docs/pages/settings-account.md` | after |
| 8.4 Account settings | `settings-account-password-sent.html` | Password link sent | `ia/docs/pages/settings-account.md` | after |
| 8.4 Account settings | `settings-account-delete.html` | Delete | `ia/docs/pages/settings-account.md` | 5 |
| 9.0 Owner dashboard | `owner-dashboard.html` | Default | `ia/docs/pages/owner-dashboard.md` | 6 |
| 9.0 Owner dashboard | `owner-dashboard-empty.html` | Empty | `ia/docs/pages/owner-dashboard.md` | 6 |
| 9.0 Owner dashboard | `owner-dashboard-preview.html` | Preview for the operator | `ia/docs/pages/owner-dashboard.md` | after |
| 9.0 Owner dashboard | `owner-dashboard-dip.html` | Dipping team | `ia/docs/pages/owner-dashboard.md` | after |
| 9.0 Owner dashboard | `owner-invite.html` | Invite email | `ia/docs/pages/owner-dashboard.md` | after |
| 9.0 Owner dashboard | `owner-welcome.html` | First entry | `ia/docs/pages/owner-dashboard.md` | after |
| 9.2 Monthly owner digest | `owner-digest.html` | Default | `ia/docs/pages/owner-digest.md` | 6 |
| 9.2 Monthly owner digest | `owner-digest-dip.html` | Dipping team | `ia/docs/pages/owner-digest.md` | after |
| 9.2 Monthly owner digest | `owner-digest-preview.html` | Preview for the operator | `ia/docs/pages/owner-digest.md` | after |
| 9.2 Monthly owner digest | `owner-email.html` | Email settings | `ia/docs/pages/owner-digest.md` | after |
| 10.0 Check-in entry | `checkin-entry.html` | Default | `ia/docs/pages/checkin-entry.md` | in colour |
| 10.1 Pre-Q1 privacy disclosure | `checkin-privacy.html` | Default | `ia/docs/pages/checkin-privacy.md` | in colour |
| 10.1 Pre-Q1 privacy disclosure | `checkin-left.html` | Left without answering | `ia/docs/pages/checkin-privacy.md` | after |
| 10.2 Questions | `checkin-questions.html` | Default | `ia/docs/pages/checkin-questions.md` | in colour |
| 10.2 Questions | `checkin-questions-loading.html` | Loading | `ia/docs/pages/checkin-questions.md` | in colour |
| 10.3 Check-in complete | `checkin-complete.html` | Default | `ia/docs/pages/checkin-complete.md` | in colour |
| 10.4 Invite link expired | `checkin-expired.html` | Expired | `ia/docs/pages/checkin-expired.md` | in colour |
| 10.5 Already submitted | `checkin-already.html` | Already | `ia/docs/pages/checkin-already.md` | in colour |
| 10.6 Submit error | `checkin-submit-error.html` | Submit error | `ia/docs/pages/checkin-submit-error.md` | in colour |
| 11.0 404 Not found | `not-found.html` | 404 | `ia/docs/pages/not-found.md` | 7 |
| 11.1 500 Server error | `server-error.html` | 500 | `ia/docs/pages/server-error.md` | 7 |
| 11.2 Maintenance | `maintenance.html` | 503 | `ia/docs/pages/maintenance.md` | 8 |
| 11.3 Cookie consent | `cookie-consent.html` | Default | `ia/docs/pages/cookie-consent.md` | 7 |
| 11.3 Cookie consent | `cookie-consent-manage.html` | Manage | `ia/docs/pages/cookie-consent.md` | 7 |
| 11.4 Toast / inline notification | `toast.html` | Default | `ia/docs/pages/toast.md` | 7 |

## Batches

Cut by flow or role, so that neighbours share patterns, states and data. A batch over 7 files goes to two or more agents, one node never split between two. Every batch is accepted by the parent and shown to the user before the next one starts.

| # | What | Files | Status |
|---|---|---|---|
| 1 | Team pulse and alert: 4.1, 4.2. The contract test | 10 | accepted |
| 2 | Onboarding: 2.0 loading, 3.0 to 3.3 | 10 | accepted |
| 3 | Log in and access: 2.1 to 2.4 | 9 | accepted |
| 4 | Programs: 5.0 to 5.2 | 12 | accepted |
| 5 | Team and settings: 6.0, 8.0 to 8.4 | 11 | accepted |
| 6 | Owner and payment: 7.1 to 7.3, 9.0, 9.2 | 7 | accepted |
| 7 | Public and system: 0.0, 1.0, 1.1, 1.6, 11.0, 11.1, 11.3, 11.4 | 10 | accepted |
| 8 | LATER, the last batch by the user's decision: 1.2, 1.3 error, 1.4, 1.5, 11.2 | 5 | accepted |

## Canonical data

One set for the whole product. A new screen copies it and never invents a second one. Read again from the coloured screens on 29 December 2026: where a grey screen says something else, this table is right.

| What | Value |
|---|---|
| Company | Acme Co. |
| Operator | Priya, in full Priya Nair, priya@acme.co |
| Owner | Marcus, marcus@acme.co |
| Employees, the 18 of 6.0 | Dev P. (Invited), then all Active: Yemi O., Sam K., Ana R., Noor H., Ben T., Mia L., Omar S., Lucy W., Jan V., Ines C., Raj D., Ella F., Leo G., Zoe N., Max E., Tara J., Finn A. The address is the first name in small letters: yemi@acme.co. `company.com` stands only in a placeholder; a typed value in an input is corrected too |
| Mistyped invites on 3.3 | `ana@compnay.com` and `dev@company,com`. They are the error being shown: keep them |
| Mistyped address on 2.4, the request | `priya@acme,co`: the address of the operator with a comma for the dot, as in `dev@company,com` on 3.3. It is the error being shown: keep it |
| Read | the words are Steady, Dipping, Low. The week of Aug 3 is Steady, 7.4 out of 10, or in the dip series Dipping, 5.9. 72% of the team answered, in both |
| 7.0 | "holding steady" in the lead; "Your owner sees a team-level signal only" |
| Seats | 18 of 50 on Starter |
| Seats at the upgrade, 7.1 to 7.3 | 18 seats, $90 a month: 18 x $5. Free covers up to 10, so the team is already over it |
| Trend, the steady series | the score of each week by the date of its Monday, 2026: Jun 15 6.1, Jun 22 6.9, Jun 29 6.5, Jul 6 7.7, Jul 13 7.2, Jul 20 7.5, Jul 27 7.3, Aug 3 7.4. A picture shows the last five, 4.1 lists all eight. July on 9.2 is 7.4, the mean of its four weeks; June is 6.5 |
| Trend, the dip series | the same to Jun 29, then Jul 6 7.5, Jul 13 7.2, Jul 20 7.3, Jul 27 6.7, Aug 3 5.9, Aug 10 5.7, Aug 17 5.8, Aug 24 6.2, Aug 31 6.7, Sep 7 7.0, Sep 14 7.3. The alert of 4.2 belongs to Aug 3, the recovery to Sep 14. On the dip digest August is 5.9 and July 7.2 |
| On a week that is open | four scores and the word Open, no number for Aug 3 |
| Company size | 10 to 24 people |
| Plans | Free $0, Starter $5, Growth $9 per seat a month; the bill is $90 a month, on Growth $162 (18 seats); the next billing cycle starts on Aug 12 2026; the invoices are Jul 12 2026, 18 seats, $90, and Jun 12 2026, 17 seats, $85. On Growth it is one month later: Growth began on Aug 12 2026, invoice $162, and the next cycle starts on Sep 12 2026 |
| Programs | Steady Weeks, Move More, Money Calm, Team Ties |
| Join link and code | brio.app/join/steady-otter, STEADY-OTTER; after "Regenerate code" brio.app/join/calm-heron, CALM-HERON |
| The new email of the operator, 8.4 | priya.nair@acme.co; with the comma for the dot, `priya.nair@acme,co`, on the error: keep it |
| Owner invited | Jun 12, the day Starter began |
| A check-in | goes out on Monday, closes at the end of Friday |
| Contacts | support@brio.example, wellbeing@brio.app |

## Subagent contract

Handed over word for word. The parent fills the five values in angle brackets before every launch.

> **Your screens and states:** <files>. **IA node of each:** <X.Y and ia/docs/pages/...md>. **Canonical data:** the table above, word for word. **Example screen:** `design/share-owner.html`, one for the whole stage. **Language:** `lang="en"`.
>
> You dress a finished grey screen in a finished system. You decide nothing about how it looks.
>
> **Read first, in this order.**
> 1. `design/system/CLAUDE.md`; this file, sections Canonical data, Contract, Rename map.
> 2. The grey originals `wireframes/<file>`, and in `wireframes/_nav.js` the shell that `BRIO_WF.render({shell, tab})` puts around them: without it the page comes out with no header.
> 3. Your rows in `wireframes/docs/screens.md`; `wireframes/docs/conventions.md`.
> 4. `voice/docs/microcopy.md`, your screens, and its section "Stage 12"; your IA node.
> 5. Your row in `design/kit/docs/responsive.md`, Part B, and in `design/kit/docs/motion.md`, "Screen by screen".
> 6. `design/kit/docs/architecture.md`, Usage rules.
> 7. `design/kit/<component>.html` for every component and pattern on your screen: "When to use it", Constraints, and "Added at stage 12" where there is one.
> 8. `design/kit/shell.html` for the shell, and the example screen for the file around it.
>
> **You write** only your own `design/<file>`, with exactly the name of the grey original, state suffix included. **You never write** `design/_nav.js`, `design/system/`, `design/kit/`, `voice/`, `ia/`, `wireframes/` or another screen.
>
> **Landmarks (step 7).** The content column is `<main class="wf-content" id="content">`; the bar, the footer, the tab bar and a dialog stand outside it. A bar with links is preceded by `<a class="wf-skip" href="#content">Skip to content</a>`. The titles of the public footer are `h2`.
>
> **The skeleton of the file.** Copy the head of the example screen, the script `_theme.js` in it, the empty `<aside class="ds-panel" id="ds-panel">`, and the script `_nav.js` at the end; change `title` and `robots`; add a `description` on an indexed public page only. The name of the screen in the panel comes from its row in `design/_nav.js`. The viewport tag stays. The title is "Screen name - Brio" in the app and on every state; a public page takes title and description from its IA node. `robots` is copied from the grey file. A state of a public page takes the same title pattern as the app and is noindex. The Google Fonts link in the head of the example is part of the skeleton: keep it, name no typeface anywhere else. App bar, tab bar and footer come from `shell.html` with the right tab on, not from the example; the `aria-label` of the app bar as in the grey file ("Brio app", "Brio setup", "Brio"). A child screen keeps its parent tab on, with `aria-current="page"`. The ids `wf-appbar`, `wf-appfoot`, `wf-tabbar` are not needed.
>
> **Links.** Every `href` inside the screen leads to a `design/` page by its bare name. None leads to `wireframes/`. A page of a later batch does not exist yet: link to it anyway and list it.
>
> **The body.** Structure, order and set of blocks from the grey screen. Rename the classes by the Rename map and drop every inline style by the same map. A composition that is a pattern is attached as that pattern, not rebuilt. Card titles are headings: a plain `h2` in the app stays plain, a grey `div.wf-card-h` becomes `h2.wf-card-h` in the app and `h3.wf-card-h` under a section title on a public page. A group of Radio options carries `role="radiogroup"` and its question as `aria-label`. Keep every other `aria-label` word for word: the State block takes its error icon from a label that starts with "Could not load". A `.wf-list` that is not a `ul` carries `role="list"` and its rows `role="listitem"`, except a `nav.wf-list` of links, which stays as it is. A switch carries the name of its row as `aria-label`: "On" alone names nothing. An action repeated down a page is told apart the same way, the visible word first: `aria-label="Resend, Dev P."`, `aria-label="Change email"`. A grey `span.k` over a field becomes `label.k` with `for`, and the duplicate `aria-label` of the field goes. On 8.x the Settings link carries `aria-current="page"` and no tab is on. A grey `p.wf-card-h` becomes `h2.wf-card-h`. Text comes from the grey screen, word for word: it passed the voice pass. If `microcopy.md` or the IA node says it differently, or asks for a block the grey screen does not have, the grey screen wins and you report the line. (Only while the roll-out ran. Since it closed, `microcopy.md` owns the text and the IA node the set of blocks: D-36, D-40.)
>
> **One solid button.** When the grey screen repeats its main action in solid (5.1 Draft, 5.1 Ended), the first one stays solid and every repeat becomes a plain `.wf-btn`. The words stay. A dialog has its own solid button. On a public page it is rule U2: every solid leads to the same place, so the closing band and the recommended plan keep their solid "Start free".
>
> **Notes of the prototype stay in the grey file.** "Hypothesis", "Pricing is a working figure...", "not wired up", "a later phase": the user took them off every coloured screen. Drop the line or the tag and report it. A "!" with `aria-hidden` in front of a heading is dropped too.
>
> **An open dialog.** `.wf-screen` behind it carries `inert`, so Tab does not reach the page under the dialog.
>
> **All states** of your row, not only the base. The error and loading states of 2.0 and 2.1 keep the split layout of their base page.
>
> **A loading state speaks.** Its visible sentence about the work carries `role="status"`. Where there is none, put `<p class="wf-sr" role="status">` with the line from `microcopy.md`, "said to a screen reader", right before `.wf-content`.
>
> **An error under a field** is `span.wf-err` inside its label, with `role="alert"`, and the input carries `aria-invalid="true"`. When the message is about several fields, every one of them carries it.
>
> **A lone link** in a grey `p.wf-micro` becomes `a.wf-micro` in a plain `p`: it gets its 44px. A link inside a sentence stays as it is. A `referrer` meta of the grey file is copied.
>
> **Forbidden in the file:** `<style>`, `style=`, `@media`, `transition`, `animation`, `@keyframes`, a hex, a px, a typeface name, a class the system does not have, a `<link>` to any other stylesheet. The one exception: attributes inside an inline `<svg>` icon.
>
> **Something is missing.** A component, a variant, a state, a token or a line of text: do not draw it, do not take a similar one, do not leave a hole. This covers what the screen cannot be built without; a gap that is only visual is reported and the screen stays. Delete the draft of that screen, finish the others, and order it: "what is missing, on which screen, in which zone, what the grey original says". The parent adds it and a new agent builds the screen.
>
> **Before you hand in,** run `node design/kit/tools/contract.mjs <your files>`. It must report 0 defects.
>
> **Hand in:** the files; your screens and states counted; orders to the system; lines of text that differ or are missing; links to pages that do not exist yet; and every question you had to ask or answer by a guess, with the file that should have answered it.

### Rename map

| Grey | Coloured |
|---|---|
| `.wf-mark` with a tick, with `!` | `.wf-badge ok`, `.wf-badge warn` |
| `.plan-grid`, `.plan`, `.plan pick` | `.wf-plans two`, `.wf-plan sm`, `.wf-plan sm rec` |
| `.wf-rec` | `span.wf-tag on` |
| `.wf-hyp`, `.ci-always`, a grey `span.wf-tag` | `span.wf-tag` |
| `.ci-box` | `.wf-card` |
| `.ci-priv` on a card, 5.2 | kept: it is in `oneoff.css` and sets the rhythm of the "Always on" lines |
| `.wf-show` | `button.wf-rowlink`, in `.k.wf-showrow` as in grey; the field is a `div.wf-field` and the name a `label for`, or the label names the button and the input has no name |
| `.wf-search` | `.wf-copy` |
| `.wf-faq`, `.wf-faqrow`, `.wf-faqq`, `.wf-faqa` | `.wf-list`, `.wf-list-row qa`, `.q`, `.a` |
| `.wf-flow`, `.step`, `.sn`, `.stx`, and `.wf-ico sm` in it | `.wf-grid3`, `.wf-card`, `.wf-card-h`, `.wf-body`, `.wf-ico` |
| `.wf-see` on 1.1, `.wf-seerow` | `.wf-seepanel`, `.wf-see-row` |
| `.wf-quick` | `.wf-btns` |
| `.cookie-dialog` | dropped: the Dialog scrolls itself |
| `.wf-alert` on 4.2 recovered | `.wf-alert settled` |
| `.wf-panel` | never copied |

| Inline style in the grey file | Coloured |
|---|---|
| `hi` on the bars of a Spark | always the last two bars, whatever the grey screen marks (the user's decision) |
| `height:N%` on a bar; `height` on a spark | class `hN` on the bar; dropped on the spark |
| `flex-direction:column` on `.wf-btns` | `.wf-btns stack`; `block` on the Buttons stays |
| `justify-content:flex-end` on `.wf-btns` | `.wf-btns end` |
| `justify-content:center` on `.wf-btns` | dropped: the State block and the Outcome head centre it |
| `max-width` 520 or 560px; 640 or 720px | `.wf-col`; `.wf-col lg` |
| title and Close side by side in a dialog | `.wf-dialog-h` |
| an icon beside a heading | `.wf-beside`. Beside a privacy strip the icon goes: the strip carries its own shield |
| widths of a skeleton; 60px; the size of a button | `w40`, `w44`, `w50`, `w60`, `w70` (55% is `w50`); `pill`; `act` |
| `width:36%` in the usage bar | `w36` |
| any margin or padding | dropped: the system sets the rhythm |

| Media placeholder (`.lbl`) | Picture from `design/visuals/`. History: Horizon has no such pictures, and they left on 29 December 2026 (D-55); the folder keeps only the prompts |
|---|---|
| 2.1 Log in | `team-table.jpg`, as on 2.0 |
| 1.0 Pricing, 1.1 Security and privacy | `product-owner-view.jpg` |
| 1.4 Help | `product-dashboard.jpg` |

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
