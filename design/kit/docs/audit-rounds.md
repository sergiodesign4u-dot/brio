# Audit rounds after v1.0

*Round 1, December 2026, on the frozen commit of v1.0. Three independent readers: a design critique of 28 screens (25 of 40), a walk through every flow at two widths, and Codex on contradictions between files. The wrong words and links were checked in the files; the judgements of the design critique are its own. Round 2 is below. Round 3 comes after the redesign.*

## Round 3

Round 3, 23 December 2026, on `fc272f0`, after Horizon reached all 115 pages. Three independent readers: Codex on contradictions between files (12 findings), a critique of the design (20), a walk through every flow at 360 and 1280 (30). Repeats are merged. "Checked: yes" means the place was read again in the file, measured in a browser or seen on the picture; "reader only" means it was not. The user accepted the proposals the same day; the last column says what is built. Not covered: a real iPhone, a screen reader, Safari, the walk in the dark theme.

Of R31 to R42, which Horizon was to close: solved R31, R34, R36, R38, R40; partly R32, R33, R35, R37, R39, R41, R42.

### Can be fixed at once

| # | Weight | Screen | What is wrong | Proposal | Found by | Checked | Status |
|---|---|---|---|---|---|---|---|
| R67 | high | 5.2 | Opened from a draft or an ended program, the script of the page stops with an error. Money Calm says "For Steady Weeks", the counter stays at "1 of 3", "Save and activate" works with nothing chosen. On the active program a fourth question can be ticked. Breaks R47 and R51 again; came in with 4ab08a1 | Find the note from its own block, run the counter on every way in, add a check for page errors | UX, Codex | yes | Built, D-49 |
| R68 | high | 4.0, 4.1, 4.2, 9.0, 9.2 | The ridge has no floor: at a score of about 3.5 the number lies on the white ground and cannot be read | Keep every point between the ground and the last action; add 3 and 9.5 to the states of Ridge | Design | yes | Built, D-49 |
| R69 | high | 7.2 | "Upgrade now" starts at 837px in a window of 740 and at 768px in one of 720, with no sign that the dialog scrolls. 12 seats still show "18 seats" and "$90" | Actions fixed at the bottom of the dialog; the total follows the seats | Design, UX | yes | Built, D-49 |
| R70 | high | 5.1, 5.0 | After Steady Weeks is ended the library still calls it "Active" and asks to end it first | The ended page leads to the library with nothing running | UX | yes | Built, D-49 |
| R71 | medium | 7.1, 9.2 | The digest preview opens the real owner dashboard, and the operator has no way back. R56 was fixed on one path of two | The preview leads to `owner-dashboard-preview.html` | UX | yes | Built, D-49 |
| R72 | medium | 10.4 | "Nothing was recorded" and "resend the link": a person who has answered thinks the answer was lost, and asks for a link that cannot work | Say that an answer already sent was counted, and that the next check-in brings a new link | UX | yes | Built, D-49 |
| R73 | medium | 11.3 | With the cookie banner open at 360 the first sentence runs over the sun and part of it vanishes | The stage keeps its height under the banner | UX | yes | Built, D-49 |
| R74 | medium | 4.0 | In a dip at 360x740 the last point, 5.9, is behind the bottom bar | Lift the ridge above the bar | UX | yes | Built, D-49 |
| R75 | medium | 0.0, 1.1, 1.2, 1.5 | At 1280 the action stands to the right of its sentence, against D-44 | One column, the action under the sentence | Design | yes | Built, D-49 |
| R76 | medium | phone bar | In high contrast the icon of the current tab turns the colour of the ground and vanishes | Name the current tab in the forced colours rule | Design | yes | Built, D-49 |
| R77 | medium | 1.4, 11.0 | Search reloads Help with an empty field | Search filters the questions on the page | UX | yes | Built, D-49 |
| R78 | medium | documents | `ia/docs/pages/` still names Pulse card and the 0.4 card, and holds two replaced phrases. The list of screens says 109 pages, there are 115. `DESIGN.md` says 38 components, there are 40 | Bring the texts in line | Codex | yes | Built, D-49 |
| R79 | low | 3.0, 8.x, 11.x | Five company sizes become three while saving. Maintenance has a time without a date, and its status address is not a link. Every cookie choice ends on the guest home | Small corrections | UX | yes | Built, D-49. The status address stays plain text: the domain is not ours |
| R80 | low | 5.0, 1.5, 4.0, 1.0 | A tag starts 13px off its line. "Included" wears the ring that means Off. Text crosses the edge of the sun | Small corrections in the system | Design | reader only | Built, D-49 |

### Needs your decision

| # | Weight | Screen | What is wrong | Proposal | Found by | Checked | Status |
|---|---|---|---|---|---|---|---|
| R81 | high | 4.0 | An open week shows fog and no past weeks, the same picture as an error | Show the past weeks and a sealed current one, as 4.1 does | Design | yes | Built, D-49 |
| R82 | high | public, phone | Pricing, Security and Help are only in the footer. An earlier decision, stage 10 | A Menu button in the bar | Design | yes | Built, D-49 |
| R83 | high | 10.2 | A sunset stands behind the question before any answer, and suggests a good one | Start in fog; the sky appears with the answer | Design | yes | Built, D-49 |
| R84 | high | 5.2 | All four programs ask the same questions about work. Money Calm never asks about money | Questions of its own for each program | UX | yes | Built, D-49 |
| R85 | medium | 10.1 | About 175 words before "Continue", which starts at 1415px on a phone | One picture, one sentence, "Continue"; the five promises open below. The disclosure itself stays | Design, UX | yes | Built, D-49 |
| R86 | medium | 8.4 | Deleting the account says nothing about the paid plan, the access of the owner or an open check-in | Say all three, once the rule is decided | UX | yes | Built, D-49 |
| R87 | medium | 8.3 | Reminders go "Mondays", the day the check-in itself goes out | Name another day, for example Thursday | UX | yes | Built, D-49 |
| R88 | medium | 5.0 | The category filter does nothing, and there are four programs | Remove it until there are more programs | UX, Codex | yes | Built, D-49 |
| R89 | medium | dialogs | The solid button is the safe one in one dialog and the action in another; "Close" has three places | One rule for all dialogs | Design | reader only | Built, D-49 |
| R90 | medium | 2.1, 1.0, 1.3, 1.4 | The sunset of a steady team stands on pages about no team | A neutral sky there | Design | reader only | Built, D-49 |
| R91 | medium | 1.x | A logged-in person sees "Log in" and "Start free" on the public pages | "Dashboard" in that bar | UX | yes | Built, D-49 |
| R92 | medium | 0.0, 2.0, 3.1 | "Start with Money Calm" ends at "Recommended: Steady Weeks". Close to R29 | Carry the choice to 3.1 | UX | yes | Built, D-49 |
| R93 | medium | 5.0, 11.3, 3.0 | Checkbox, radio and filter chip are still of the browser or small | Draw them in the system | Design | reader only | Built for the checkbox and the radio; the filter chip left with R88 |
| R94 | medium | 0.0, 9.0, 4.1 | The story has positions with sky and no words; rows of 9.0 are mostly empty; 4.0 and 4.1 open with the same first screen | A shorter story, a compact part, a head of its own for 4.1 | Design, UX | reader only | Built, D-49 |
| R95 | low | 4.3, 9.0, 1.x, forms | Recovered has no dates; 9.0 says "this month" beside a weekly score; seven pages end with the same night; empty forms succeed | Decide one by one | UX, Design | reader only | Built in part: 4.3 has its weeks, 9.0 says "this week", Help lost its night, Contact checks its fields. The other last stages stay |

### Needs a new screen

| # | Weight | Screen | What is wrong | Proposal | Found by | Checked | Status |
|---|---|---|---|---|---|---|---|
| R96 | high | 4.1, 9.0, 9.2, 7.0 | A dipping team is drawn on 2 of 115 pages. The owner has no such page, and 7.0 says "holding steady, a good moment to share" in the worst week. Widens R20 | The dip on 4.1, 9.0, 9.2 and 7.0 | Design, UX | yes | Built, D-49 |
| R97 | high | 7.0, 4.0 | She has paid and invited the owner, and is asked to do it again | A page "Your owner has access" | UX | yes | Built, D-49 |
| R98 | high | 8.1 | A declined card leaves the team "on the Free plan", and Settings shows Starter with paid invoices | The Plan page on Free | UX | yes | Built, D-49 |
| R99 | medium | 4.0, 6.0 | "Invite later" opens a running week, and Team shows 18 people and 72% | A first week with "Invite the team" | UX | yes | Built, D-49 |
| R100 | medium | 6.0 | "Manage" beside any person opens the invite of Dev P. Part of R22 | Drawn together with R22 | UX | yes | Built, D-51 |
| R101 | medium | 9.0, 2.1 | The owner cannot log out, and log in always opens the dashboard of the operator | "Log out" on 9.0 and the first entry of the owner | UX | yes | Built, D-51 |

### Withdrawn in round 3

| # | Screen | Found by | What was reported | Why it is withdrawn |
|---|---|---|---|---|
| R102 | 1.x | Design | "Start free" on a phone is 34px high, under 44 | The area that answers to a finger is 44px, measured in the browser |
| R103 | documents | Codex | `microcopy.md` holds "Thanks, you're done" and "Thanks for reaching out" | They are records of the text before; the replacements stand in the same file |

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
| R62 | low | 8.2 | UX | "What your team sees" opens the real check-in and can be sent | The preview from R24 | Built with R24, D-52 |

## Needs a new screen or your decision

| # | Weight | Screen | Found by | What is wrong | Proposal |
|---|---|---|---|---|---|
| R20 | high | 4.1 | UX | The alert says the team has dropped, then "View full pulse" shows "Steady 7.4" | Built in round 3: `team-pulse-dip.html` |
| R21 | high | 3.1 | UX | "Browse programs" leaves onboarding and nothing leads back | Built, D-51: a library inside setup |
| R22 | high | 6.0 | UX | "Remove from team" does not exist, although the move to Free asks for a smaller team | Built, D-51: manage and remove, the full list |
| R23 | high | 6.0 | UX, partly a guess | Nothing says what turns "Invited" into "Active". If answering does, the list shows who answered | Built, D-51: the status changes on Mondays and does not depend on an answer |
| R24 | medium | 5.2 | UX | The preview of a check-in looks like a real one and can be sent | Built, D-52: the preview is labelled and sends nothing |
| R25 | medium | 2.2 | UX | Signing up by link skips onboarding | Built, D-52: the link asked for at sign up opens setup |
| R26 | medium | 3.2, 6.0 | UX | Invites are sent with no confirmation | Built, D-52: the page says where the invite went |
| R27 | medium | 4.0, 4.1 | UX | The trend is sold on Starter and is already visible before the upgrade | Built, D-52: Free shows the last score and no trend |
| R28 | medium | 9.2 | UX | "Unsubscribe" opens the dashboard | Built, D-52: a page of email settings |
| R29 | medium | 2.0 | UX | The plan chosen on the price page is lost at sign-up | Built, D-52: sign up names the chosen plan |
| R30 | low | 10.1 | UX | "Leave" returns the employee to the invitation | Built, D-52: a page that says the tab can be closed |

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
