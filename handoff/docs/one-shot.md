# How to add a feature

*Stage 13, step 7. A prompt to copy whole: fill the first line and give it to Claude, or read it as a checklist. It was tested by agents who had seen nothing but this repository. Shown on `handoff/handoff.html`. Readers: a new developer, and Claude in a new session.*

```text
Add this to Brio: <the feature, its IA node, and the states you need>.

Read the files from disk. Decide nothing by taste: the product has already decided it, and this is where.

READ FIRST, IN THIS ORDER
1. CLAUDE.md, then design/system/CLAUDE.md.
2. The node of the feature, ia/docs/pages/<node>.md: what the screen is for, its blocks, its states. The node is the list of states, not the usual four.
   If no state says that the action succeeded, add it: success is said in place.
   Then design/kit/docs/rollout.md, "Canonical data": the one invented company. A number that is not there is derived from it and added to that table, never made up.
3. handoff/docs/behaviour.md: the rules for every flow, then the rows of this feature. "no screen" marks a state that is required and not drawn: that is your work. What stands under "Not decided" is a question for the owner of the project, never a guess.
4. handoff/docs/map.md: find the nearest screens of the same type and take the same components and patterns.
5. Those screens in design/, and design/kit/<component>.html for each component you use: "When to use it" and Constraints.
6. design/kit/docs/rollout.md, "Contract of a screen": the skeleton of the file, landmarks, links, headings, one solid button, open dialog, loading, errors, forbidden, and "Names to know". The contract in rollout.md is short and every line of it holds.
7. design/kit/docs/architecture.md, Usage rules, every row of the table; the retired ones are named under it. design/kit/docs/responsive.md and motion.md for the components you use.
8. voice/docs/voice.md, and the rows of the nearest screens in voice/docs/microcopy.md.

TWO STEPS, NEVER ONE
- In the file of a screen nothing is invented. It is assembled from design/system/ and has no style of its own.
- What the system lacks is added to the system first, whole, and only then stands on the screen.
  A component is five things: css with its states in design/system/components/; a page in design/kit/ with every state in both themes; a row in design/kit/_nav.js in the group of its level; a row with the level in design/kit/docs/inventory.md; an @import in design/system/index.css in the group of its own level, never at the end.
  A value goes into design/system/tokens.css; a colour is a role and gets its pair in the dark theme in the same edit.
  Before you add anything, look for it in map.md: most of what seems to be missing is a variant that exists. A class marked "one-off" in map.md has its limit written beside it in design/system/oneoff.css: a second screen may turn it into a component.

IN THE FILE OF A SCREEN, WORD FOR WORD FROM design/system/CLAUDE.md
- "`@media` in `design/*.html` is a defect, found by grep."
- "`transition`, `animation` and `@keyframes` in `design/*.html` are a defect, found by `design/kit/tools/motion.mjs` and grep."

WORDS
- A string that exists is taken from microcopy.md as it is.
- microcopy.md has two kinds of table. Section B goes by node and zone, the tables after it go by file. Where two rows name the same place, the later one counts.
- A new one is written by voice.md and entered in microcopy.md, in a table by file at the end: file, text. Then it goes on the screen, the same to the letter.
- An older string may break voice.md, "We sent" on 2.2 for one. The new string follows the rule; the old one goes to the backlog.
- No promise about privacy, storage or law that the repository does not already make.

THE FILES
- Flat in design/. Every state is a file of its own: <screen>-<state>.html. The base state has no suffix. Common ones: -loading for anything that runs, -error, -empty; otherwise one plain word. A second screen inside a node takes its own word before the state: reset-password-request, reset-password-request-error.
- Copy the head, robots included, the theme script in it, the empty panel and the script at the end from the nearest screen of the same node.
- Where an IA node and the coloured screens disagree about the shell, the bar, the footer or the layout, the screens and the usage rules are right.
- No grey file is made in wireframes/: that folder is frozen. The row in design/_nav.js says grey: false: drawn straight in colour. A coloured screen never links to wireframes/ (D-55).
- Link the feature from the screens it is reached from, and back. A tab or a way back leads to the state the person is in; the prototype keeps that memory in design/_nav.js, function visit().
  A state that belongs to a week gets its file in the map `weeks` there. A new kind of week also gets its page in `home`, and in `to` for every tab with a page of its own; without that the tabs lead to the main state. The plan, the owner and a planned change are set by the lines under `weeks`.

REGISTER, OR THE SCREEN EXISTS ONLY ON DISK
1. design/_nav.js: a row for each file, in its group. The order matters: a label that ends with a number, "Team 6.0", opens a node and is the page the node opens on; the rows after it, with no number, are its states, up to the next number.
2. design/overview.html: the screen in its group, the count of the group, and the total, which is written by hand in several sentences: search the page for the old number.
3. design/kit/docs/rollout.md, Estimate: a row for each file, with the node; the batch is "after".
4. design/kit/docs/motion.md, "Screen by screen": a row for each file, and the same row in design/kit/motion.html. In design/kit/docs/responsive.md, Part B, the files join the row of their node; design/kit/responsive.html says the same.
5. ia/docs/pages/<node>.md: the state is drawn now. Its page ia/<node>.html says the same. A new dialog is also named in ia/docs/pages/dialog.md; a new route between nodes in ia/docs/sitemap.md and ia/sitemap.html.
6. handoff/docs/behaviour.md: "no screen" becomes the name of the file.
Nothing goes into wireframes/docs/. A count such as "N of 99 screens" elsewhere (component css, the kit, CLAUDE.md, a11y.md) is a measurement with a date: leave it.

CHECK, AND SHOW THE OUTPUT
The whole set takes three to five minutes. Run the independent ones side by side. In zsh pass several files as an array or by name, not as one string.
- node design/kit/tools/contract.mjs <your files>: 0 defects.
- node design/kit/tools/errors.mjs <your files>: opens each page on a phone and on a desktop, presses every control that stays on the page, and lists what a script threw. 0 errors.
- node design/kit/tools/walks.mjs: clicks through the prototype as a person does, and finds a link that is alive and wrong. 0 failed. A new way through the product gets its row in the list W of that file: name, first page, steps, last page, text on it.
- node design/kit/tools/sweep.mjs and node design/kit/tools/motion.mjs: 0 defects.
- node handoff/tools/a11y.mjs contrast, then focus, zoom, structure: 0 findings on your files.
- node handoff/tools/map.mjs, then node handoff/tools/page.mjs.
- If you touched design/system/: capture.mjs before and after, then diff.mjs. Only what you meant to move has moved.
- Then look at every state yourself, at 360 and 1280, in both themes.

HAND IN
- The files, and what you added to the system.
- Everything you could not find, and everything you decided without a source, one line each, with the file that should have answered. Do not hide a guess: it is the most useful line of the report.
```
