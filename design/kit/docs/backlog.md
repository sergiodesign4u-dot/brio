# Backlog

*What the system deliberately does not carry yet, why, and which stage closes it. A row here is a decision, not a forgotten task: everything on this page was found, looked at, and left out on purpose.*

The closed rows are in [history.md](history.md), word for word: S1 to S13, V5, V10, R1 to R6, M1 to M4, H1 to H3, H6, H9, H11, H13, H15, H17, H18, and those with no number. A mark such as "backlog R6" anywhere else leads there.

## Deferred by decision, not by oversight

| What | Why | Who closes it |
|---|---|---|
| **A component token layer.** `--button-bg`, `--card-radius` and the like | Nothing needed one. Every state landed on a semantic role, so the point by point rule produced zero component tokens. An empty third level is a third set of names to rename through, without any flexibility in return | Only when a state fails to land on a role |
| **Photography inside the product.** The media slot only carries images on the public surfaces and the sign up panel | Attribute A5 was amended at stage 07 with the reason: a photograph of strangers on the screen where a person reports a hard week is decoration, and decoration is what A3 forbids | Not planned |

## Not deferred, decided against

| What | Why |
|---|---|
| A hover fill role (`--bg-hover`) | This product has no hover fill anywhere. Its hover language is a link darkening its ink and a bordered control darkening its line. A fill role nothing reads is the empty role trap |
| A success colour | Decided at stage 06, D-16. Principle 4: a dip is called a dip, and a success states the fact without celebrating. There is nothing for a green to do |
| A text role in the action colour | The action blue measures 4.27 against the page and would fail as text. It is never used as a label anywhere, and a role named for it would be an invitation to try |
| `.wf-media.tall` | Declared in the stage 07 kit, worn by no screen in either corpus, shown on no page. Deleted at step 2 rather than kept as a variant waiting for a use |

## Found at the hand-off (stage 13)

*Stage 13 documents the product and does not change it. These wait for the user's word.*

| # | What is missing | What it was needed for | Level that closes it | Priority | Status |
|---|---|---|---|---|---|
| H4 | **The page of the Status pill lists four words,** the product uses more: Active, Draft, Ended, Emoji | Choosing a word for a new screen | `design/kit/status.html` | low | open |
| H5 | **Forced colours take the icons and the chart away.** An icon is a mask over a background, and the system replaces the background | Windows high contrast, WCAG 1.4.11 in spirit; meaning stays in words | `base.css` and `spark.css`: a `forced-colors` block that gives them a system colour | medium | open |
| H7 | **A dialog does not take the focus, Esc does not close it.** Each dialog is a separate document with no script | `ia/docs/pages/dialog.md`, a keyboard user | the application, not the prototype | high, for the application | handed over |
| H8 | **Chips of 5.0 are 32 high to a finger where they wrap,** `--size-touch` asks for 44. The areas of two rows meet | The rule of the project; AA asks for 24 and is met | `chip.css` or the gap of the row | low | closed 29 December 2026: the filter chips left 5.0 in the critique rounds (R93). `<button class="wf-tag">` stands on 0 of the 140 pages; the rule waits for the first screen that brings a chip back |
| H10 | **Nobody has run a screen reader, or the check-in and the dashboard on a real iPhone** (the home page was seen there on 24 December 2026) | The claim that the product is accessible | a manual pass | high | open |
| H12 | **Card icons are chosen by position,** so a card that moves changes its icon | Reordering cards on a public page | the icon rules of the system | low | open |
| H14 | **The strip of the prototype takes the width of a rail from the desktop size up,** so blocks that answer to their container fall back to one column a little earlier than in the product | Judging a layout just above the breakpoint | none: the product has no rail | none | known |
| H16 | **The sentence for a second change of plan is written and not drawn** | A choice that replaces another one | `design/settings-plan-confirm.html`, `design/settings-plan-downgrade.html` | with the application, where the state is known | open |
| H19 | **Nine tokens are read by nothing in the system:** `--text-11`, `--weight-medium`, `--size-auth`, `--icon-grid`, `--icon-chart`, `--icon-team`, `--icon-pulse`, `--icon-warning`, `--glyph-strong` | A token nobody reads is a value nobody checks. Some pages of the kit still show them | `design/system/tokens.css` and the pages of the kit | low | open, found on 31 December 2026 |
