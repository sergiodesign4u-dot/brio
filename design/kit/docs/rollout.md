# Rollout: estimate, batches, canonical data, contract of a screen

*The table of every screen with its IA node, the one set of data, and the contract a new screen is assembled under. Shown on `design/overview.html`, section Rollout. The journal of stage 12, its questions and its critiques moved to [history.md](history.md); nothing there is a rule.*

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

## Contract of a screen

*Rewritten on 31 December 2026 (D-59). The first contract told how to dress a grey screen, and that work ended. This one is for a screen drawn straight in colour. Every rule was read again from the screens in `design/`.*

- **Where it comes from.** Blocks and states from the IA node, text from `voice/docs/microcopy.md`, data from Canonical data above, look from `design/system/`. A screen decides nothing about how it looks. A composition that is a pattern is taken as that pattern.
- **Skeleton.** Copy the file of the nearest screen of the same node or type: `lang="en"`, viewport, the Google Fonts link, `system/index.css`, `_proto.css`, `_theme.js`, the empty `<aside class="ds-panel" id="ds-panel">`, `.wf-screen`, and `_nav.js` at the end. Add `system/sky.js` where a `canvas.wf-sky` stands and `system/controls.js` where a switch stands. `home.js` belongs to 0.0 only.
- **Head.** The title is "Screen name - Brio" in the app and on every state, and a state keeps the name of its base page. An indexed public page takes its title and its `description` from the IA node. `robots` comes from the IA node too: only an indexed public page is `index, follow`, and its states are noindex. A page whose address carries a secret (2.4) adds `referrer` `no-referrer`.
- **Landmarks.** The content column is `<main class="wf-content" id="content">`, with `full` where its parts or its sky take the whole width. The bar, the footer, the tab bar and a dialog stand outside it. A bar with links is preceded by `<a class="wf-skip" href="#content">Skip to content</a>`.
- **Shell.** Bar, tab bar and footer come from `design/kit/shell.html`. The bar is named "Brio app", "Brio setup" or "Brio". A child screen keeps the tab of its parent on, with `aria-current="page"`; on 8.x the Settings link carries it and no tab is on.
- **Links.** Every `href` leads to a page of `design/` by its bare name, never to `wireframes/`. A page that does not exist is a dead address, and `contract.mjs` counts it.
- **Headings and roles.** One `h1`; every title of a part or a card is a heading element, in order. A `.wf-list` that is not a `ul`, an `ol` or a `nav` carries `role="list"` and its rows `role="listitem"`. A group of Radio options is a `fieldset` named by its question, or carries `role="radiogroup"` with the question as `aria-label`.
- **Names.** Every field has a `label`. A switch carries the name of its row as `aria-label`: "On" alone names nothing. An action repeated down a page says whose it is, the visible word first: `aria-label="Manage, Yemi O."`.
- **One solid button.** Outside the bar and a dialog every `.wf-btn.solid` leads to the same place (U2); a second action is a plain `.wf-btn`. A dialog has one solid button of its own. A breach of a usage rule is cured on the screen, never by bending the rule.
- **Every state** of the node, a file each, not only the base. A state keeps the layout of its base page.
- **A dialog** is a page of its own: the screen it opens over, with `inert` on `.wf-screen` so Tab does not reach it, then `.wf-overlay` and in it `.wf-dialog` with `role="dialog"`, `aria-modal="true"` and `aria-labelledby`.
- **Loading speaks.** The visible sentence about the work carries `role="status"`. Where there is none, `<p class="wf-sr" role="status">` stands right before `main`, with its line in `microcopy.md`. One of the two, never both.
- **An error of a field** is `<span class="wf-err" id="..." role="alert">` after the input and outside its `label`, or a screen reader says it as part of the name. The input carries `aria-invalid="true"` and `aria-describedby` with that id. A message about two fields stands once, and both inputs carry the two attributes (`login-error.html`).
- **An error of no field**, a save or a send that failed, is `<p class="wf-err" role="alert">` in the form, with no `aria-invalid`. What was typed stays.
- **A link that stands alone** in small text is `a.wf-micro` in a plain `p`, which gives it 44px to a finger. A link inside a sentence stays as it is.
- **Words.** No note of the prototype on a screen ("not wired up", "a later phase"). The score of a team says nothing about single people: never "no one is at risk of leaving".
- **Forbidden in the file:** `<style>`, `style=`, `@media`, `transition`, `animation`, `@keyframes`, a hex, a px, a typeface name, an em dash, a class the system does not have, another stylesheet. Attributes inside an inline `<svg>` are the one exception.
- **Something is missing.** A component, a variant, a state, a token or a line of text: do not draw it on the screen, do not take a similar one, do not leave a hole. It enters the system, or `microcopy.md`, first and whole, and then the screen is built.
- **Before you hand in,** `node design/kit/tools/contract.mjs <your files>` reports 0 defects.

### Names to know

| Class | What it says |
|---|---|
| `span.wf-status on`, `span.wf-status` | a state as a word: it holds now (Active, Current), or it does not or waits (Draft, Ended, Invited) |
| `button.wf-status` with `role="switch"` | a setting turned on or off; the markup is in `status.css` |
| `span.wf-tag`, `.on`; `button.wf-tag` | a label for a plan or a program, `.on` the one that fits; a button is a filter |
| `.wf-btn` with `solid`, `block`, `compact` | the main action, the full width, the one in the bar |
| `.wf-btns` with `stack`, `end` | a row of buttons: one under another, or at the right edge |
| `.wf-col`, `.wf-col lg` | a narrow column of a form or a text, and a wider one |
| `.wf-copy` | a field and its button on one line |
| `.wf-rowlink` | the action at the end of a row of a list |
| `.wf-list-row qa`, with `.q` and `.a` | a question and its answer |
| `.wf-dialog-h` | the title of a dialog and Close side by side |
| `.wf-plans two`, `.wf-plan sm`, `rec` | two plans side by side, the small card, the recommended one |
| `.wf-skel` with `w40`, `w44`, `w50`, `w60`, `w70`, `tall`, `pill`, `act` | a skeleton: its width in percent, a tall block, the place of a status, the place of a button |
