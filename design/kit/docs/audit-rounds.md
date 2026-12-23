# Audit rounds after v1.0

*Round 1, December 2026, on the frozen commit of v1.0. Three independent readers: a design critique of 28 screens (25 of 40), a walk through every flow at two widths, and Codex on contradictions between files. The wrong words and links were checked in the files; the judgements of the design critique are its own. Round 2 is below. Round 3 comes after the redesign.*

## Fixed

*Round 1 is R1 to R19, round 2 is R45 to R66, both 23 December 2026. The strings are in `voice/docs/microcopy.md`, "After v1.0, audit round 1" and "audit round 2".*

| # | Weight | Screen | Found by | What was wrong | What changed |
|---|---|---|---|---|---|
| R1 | high | 3.2 | UX | After onboarding "Finish" opens a dashboard with five weeks of history | "Finish" and "Invite later" on 3.2 open `dashboard-open.html`, also while invites are sent |
| R2 | high | 10.1 | UX | The employee reads "This is the whole of what your manager ever sees", yet the manager also sees the list of invited people | The line under the toggle names what they see and adds the invited list; "your name" became "your name beside an answer" |
| R3 | medium | 10.2 | UX | Sending fails, "you will not have to answer again", and "Try again" opens an empty question | "Try again" opens the sending screen, then the confirmation |
| R4 | medium | 4.0 | UX, design | An open week does not say when it closes, and its button leads to programs | 4.0 and 4.1 of an open week say "It closes at the end of Friday". The button of 4.0 stays: "Browse programs" |
| R5 | medium | 4.0, 4.1 | UX | Fewer than 5 answers: the only action is "Edit check-in" | A quiet link "Invite the team" to 6.0 beside the main button |
| R6 | medium | 5.2 | UX | A program started a second ago opens "Steady 7.4" | "Save and activate" opens the pulse of an open week; plain "Save" stays. Round 2: a new draft opens `dashboard-open.html`, because it has no history yet |
| R7 | medium | 8.1 | UX | The change to Growth never finishes: its loading screen leads nowhere | The line of the running change leads to `settings-plan-scheduled.html` |
| R8 | medium | 5.1 | UX | Ending a program does not say that the open week still runs out and gives a score | One sentence in the dialog, and in its example on 11.4 |
| R9 | medium | 11 screens | UX | "What your owner can and cannot see" takes a logged-in person to the public page | 11 screens link to 8.2 |
| R10 | medium | 0.0, 1.4 | UX | "No account is needed for the first one" hints at a later account | "No account is needed." on the three home pages and twice in Help |
| R11 | medium | 1.1, 1.4, 1.6 | UX | "How many people answered" against "a share of the team" inside the product | "The share of the team that answered" on 1.1, 1.4 and 1.6 |
| R12 | medium | 1.x | UX | No public page links back to the home page | The name is a link to 0.0 on 16 public pages; the bar looks the same to the pixel |
| R13 | medium | 1.0 | Codex | Growth is "51 to 200+" here and "open to any team size" in Settings | "Made for 51 to 200+ people, open to any team size" |
| R14 | medium | 5.1, 5.2 | Design | The answer type is called "Emoji", the product has none | "Word scale" on 5.1 and 5.2. The examples in the kit still say "Emoji" |
| R15 | medium | 10.1, 1.1 | Codex | "Team number" where the dictionary says "team score" | "Team score" on 10.1 and 1.1 |
| R16 | low | 10.2, 7.2 | UX | Prototype notes in the copy: "If sending fails", "card is declined" | Both notes removed; the error states open from the panel of the prototype |
| R17 | low | 10.0 | UX | "Ask whoever set this up" is a link to an error | Plain text |
| R18 | low | 7.3 | UX | A declined card does not say that the invite was not sent | "The invite was not sent." on 7.3 |
| R19 | low | 0.0, 1.3, 6.0 | UX, Codex | A missing answer in Help, headings said twice on Contact, "Resend" that opens "Manage invite" | The answer is in Help; each heading of Contact is said once; the row says "Manage" and opens "Manage invite" |
| R45 | high | 7.0, 7.1, 7.2, 6.0, 8.1 | UX | The company is on Free with 10 seats and pays $50, while the roster has 18 people and Settings shows 18 seats and $90 | 7.2 and 7.1 count 18 seats and $90 / month. 7.1 and 7.2 say that Free covers up to 10 people and the team has 18. The invoice of June stays at 17 seats and $85 |
| R46 | high | 5.2, 4.0, 4.1 | Codex | The send day can be any day from Monday to Friday, but every open week closes "at the end of Friday". The rule says the end of the fifth day | Only Monday. 5.2 says "The check-in goes out every Monday and closes at the end of Friday." in place of the choice |
| R48 | medium | 4.0, 4.1 | UX | "Edit check-in", then "Save", always lands on "Steady 7.4", also from an open week or a week with too few answers | "Save" opens `program-detail-saved.html`: "Saved. Applies from the next cycle." "Try again" after an error leads there too |
| R49 | medium | 4.0, 4.1 | UX | "No active program yet" opens a library where Steady Weeks is active | Both links open `program-library-empty.html` |
| R50 | medium | 5.0 | UX | "Start with Steady Weeks" opens a program that already runs | "Start with Steady Weeks" and "Select" beside it open `program-detail-draft.html` |
| R52 | medium | 5.1 | UX | The dialog says an open check-in runs to its close, the next screen says "This program has finished" | The ended page says "no new check-ins go out" and repeats the sentence about the open check-in |
| R53 | medium | 8.2, 1.1, 1.4 | UX | 10.1 says the manager also sees who was invited, three other pages about privacy do not | 8.2: "You also see who was invited, never who answered". 1.1 and 1.4: the same about "your manager", in the answer to "Can my manager see my answer?" |
| R54 | medium | 10.1 | Codex | "There is no named list" stands above "Your manager also sees who was invited" | "There is no list of who answered and no individual timeline." |
| R55 | medium | 3.0, 3.2 | UX | A team of 10 to 24 people starts on Free without a word about its limit | 3.2, also while invites are sent: Free covers up to 10 people, and with a larger team new check-ins stop until it fits or the plan is a paid one |
| R56 | medium | 7.1 | UX | "Open the owner dashboard" leaves Priya in the view of the owner with no way back | "Preview the owner dashboard" opens `owner-dashboard-preview.html`, named a preview, with "Back to dashboard" |
| R57 | medium | 10.2 | UX | "Send answers" works with nothing chosen, and the employee reads "Your answer joined" | "Send answers" is disabled until an answer is chosen |
| R58 | medium | 1.4 | UX | "Changes take effect from the next billing cycle", but moving from Free to a paid plan is charged at once | "Moving from Free to a paid plan is charged at once. Other changes take effect from the next billing cycle." |
| R60 | low | 2.x | UX | "Brio" is plain text on the login and sign up pages | The name is a link to 0.0 on the 16 pages of 2.x and on the new one after an account is deleted |
| R61 | low | 4.1 | UX | "Invite the team" opens a roster of 18 people | "Invite the team" on 4.1 opens `team-roster-empty.html` |
| R64 | low | 11.3 | UX | The message "Program ended" has an "Undo" button, and the rules say there is no undo | "Undo" removed. The toast stands on 11.4 |
| R65 | low | 6.0 | Codex | "Resend invite" on one screen, the voice rules say "Resend" | "Resend" |
| R66 | low | 5.1 | Codex | "Back to programs", the voice rules say "Browse programs" | "Browse programs" on both pages |
| R47 | medium | 5.2 | UX | "The first check-in goes out on the send day you chose", and the next screen says the week is already open | "The first check-in goes out to your team now." The ended page no longer says "from the next cycle" |
| R51 | medium | 5.0 | UX | "Select" on three other programs opens Steady Weeks | Each of the three has a draft of its own, and 5.2 opened from it carries its name. 5.0 and the drafts say "One program runs at a time" |
| R59 | low | 0.0, 1.4 | UX | For a person who is logged in, "Brio" opens the home page of a guest | For a logged-in person the name opens `home-operator.html` or `home-owner.html` on every public page |
| R63 | low | 8.4, 2.1 | UX | After the account is deleted the login page says "Welcome back" | Deleting ends on `login-deleted.html`: "Your account and company data are deleted." in place of the welcome |

## Round 2, still open

*Round 2, 23 December 2026, after the 19 fixes. Two independent readers: a walk through every flow at two widths, and Codex on contradictions between files. The quotes were checked in the files. Seventeen of the 19 fixes hold; R2 is true on 10.1 only, and R6 needed a second fix, made the same day.*

| # | Weight | Screen | Found by | What is wrong | Proposal | Why it is open |
|---|---|---|---|---|---|---|
| R62 | low | 8.2 | UX | "What your team sees" opens the real check-in and can be sent | The preview from R24 | Waits for the screen of R24, which does not exist yet |

## Needs a new screen or your decision

| # | Weight | Screen | Found by | What is wrong | Proposal |
|---|---|---|---|---|---|
| R20 | high | 4.1 | UX | The alert says the team has dropped, then "View full pulse" shows "Steady 7.4" | Draw the pulse of a dipping team |
| R21 | high | 3.1 | UX | "Browse programs" leaves onboarding and nothing leads back | A library inside onboarding |
| R22 | high | 6.0 | UX | "Remove from team" does not exist, although the move to Free asks for a smaller team | A dialog for an active person and the full list |
| R23 | high | 6.0 | UX, partly a guess | Nothing says what turns "Invited" into "Active". If answering does, the list shows who answered | The status changes only between weeks |
| R24 | medium | 5.2 | UX | The preview of a check-in looks like a real one and can be sent | A labelled preview that sends nothing |
| R25 | medium | 2.2 | UX | Signing up by link skips onboarding | A version of the screen for sign-up |
| R26 | medium | 3.2, 6.0 | UX | Invites are sent with no confirmation | A "sent" state |
| R27 | medium | 4.0, 4.1 | UX | The trend is sold on Starter and is already visible before the upgrade | A Free view without the trend |
| R28 | medium | 9.2 | UX | "Unsubscribe" opens the dashboard | A small page of email settings |
| R29 | medium | 2.0 | UX | The plan chosen on the price page is lost at sign-up | A line that names the plan |
| R30 | low | 10.1 | UX | "Leave" returns the employee to the invitation | A state "You can close this tab" |

## Goes into the redesign

| # | Weight | Screen | Found by | What is wrong | Proposal |
|---|---|---|---|---|---|
| R31 | high | all | Design | One white card for everything: a score, an invoice and a question weigh the same | A main stage and quiet parts |
| R32 | high | 0.0, 1.1, 10.1 | Design | Privacy is told on every screen and drawn on none | One picture of the mechanism |
| R33 | high | 4.0, 4.1, 9.0 | Design | The chart is a row of small bars without dates or values | A large form that carries the data |
| R34 | high | 4.0, 4.2 | Design | A dip looks like a steady week with a banner | Its own composition |
| R35 | high | 4.0 | Design | An open week looks like missing data | A sealed week with its opening day |
| R36 | high | 4.0 | Design | The score bars stand right above "72% answered" and read as participation | Two measures kept apart |
| R37 | high | 10.1, 10.2 | Design | 179 words before one question, then three plain radio rows | One picture, one sentence, a large answer scale |
| R38 | high | 0.0, 1.1 | Design | The first screen is a shrunken screenshot, its small text cannot be read on a phone | A live first screen |
| R39 | medium | 0.0, 1.0, 1.1, 1.4 | Design | Two screenshots repeat on four pages, and one icon has several meanings | One proof for each page, one meaning for each icon |
| R40 | medium | 5.0 | Design | Programs differ only by text | A sign of its own for each program |
| R41 | medium | phone | Design | The public menu disappears, the bottom bar is small text | A menu and a designed bar |
| R42 | low | 5.0 and system | Backlog H5, H8, H9 | Icons and chart in high contrast, small filter chips, pale bars | Requirements for the new components |

## Withdrawn after checking

| # | Weight | Screen | Found by | What is wrong | Proposal |
|---|---|---|---|---|---|
| R43 | - | 1.3, 3.0, 5.2 | Codex | "Try again" leads to success, not to the form | By design: in the prototype the second attempt works |
| R44 | - | documents | Codex | The rollout plan says 25 screens are in colour, the overview says all | The plan is a dated record of the start of stage 12 |

## Done after v1.0

- The check-in question is one sentence everywhere: "How has work felt this week?"
- The price page no longer sells custom nudge scheduling.
- 2.2 no longer promises an email to every address.
- The card fields of 7.2 can be filled in by the browser.
- On 2.0 and 3.3 a screen reader hears the name of a field and its error apart.
- The panel of the prototype shows every screen and state, and keeps the current one in view.
