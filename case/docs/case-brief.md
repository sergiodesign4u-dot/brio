# Brio: brief for the case study

*24 December 2026. For whoever updates the case on the portfolio, a person or an agent. The case that is live, serhiidesign.com/work/brio.html, was written when Brio had 9 stages of 12 and no colour. Brio is now finished and published. Every number below was measured in the repository on this date; the place is in the last column.*

## The case in one minute

Small companies want to know how their team is. Their people do not trust an "anonymous" survey, because in a team of three it is not anonymous. Brio asks one question a week and turns the answers into weather: a sunset when the team is steady, rain when it dips, fog while the week is open. The owner sees the landscape and never a person.

**One line for a list of works:** A weekly check-in for companies with no HR, where the boss sees the weather of the team and never who said what.

**Role:** Product designer, solo. Built and checked with Claude Code, with Codex as a second reviewer. The decisions are mine.

**Time:** June to December 2026. **Stage:** 13 of 13, published. A concept: nobody has used it yet.

## What changed since the live case

| In the case now | Should be | Source |
|---|---|---|
| "9 of 12, visual layer in progress" | 13 of 13, finished and published | `README.md`, Status |
| Timeline Jun to Aug 2026 | Jun to Dec 2026 | `git log` |
| Tags "Research and architecture", "Shown here: research, journey, architecture" | The whole product: research, architecture, interface, design system, hand-off | `README.md` |
| 47 screens and 99 state pages | 47 screens, 140 pages with their states | `design/`, counted |
| Grey stills of the check-in and the dashboard | Colour stills in `case/media/`. Keep one grey still for the "before" | this folder |
| Decision D4, "It looks like a privacy product, not a wellness brand" | The look has changed. See "The look is weather" below. "No success colour" still holds | `docs/decisions.md`, D-16, D-43 |
| Diagram line "Workload is the driver" | The product names no cause: one question cannot know it. Use "The team is holding steady this week." | `design/dashboard.html` |
| "Clickable prototype, grey" in Artifacts | Add the product, the design system and the hand-off page | links below |

What stays true and needs no change: the problem, the research, the journey, the four mechanisms, decisions D1 to D3, the two open questions.

## The story, section by section

Draft copy, ready to edit. It keeps the British spelling of the site.

### 1. The problem

Keep the live text. It is still the best start: three users, and only one of them is the buyer.

### 2. The bet: privacy as mechanism

Keep the four mechanisms. Add what they look like now: before the question, the employee reads two sentences and one button. The five promises open below for those who want them.

*Pictures:* `privacy-phone`, `question-phone`, `done-phone`.

### 3. The look is weather

> The first version was correct and grey-blue, and it looked like every other dashboard. I had proved the logic and lost the feeling.
>
> A team has weather. That one idea gave the product its look and its privacy model a picture: from a hill you can see that it rains, and you cannot see on whom. Steady is a sunset. A dip is rain. While the week is open there is fog, because no one may count the answers as they arrive.
>
> The sky is a state and never decoration. It stands only at the top of a screen, always beside a word, so nobody has to read a colour. Forms, lists and settings stay quiet.

**What it cost:** a loud screen needs rules, or it becomes wallpaper. No sky under a form or a table, and the word always first.

*Pictures:* `dashboard`, `dashboard-dip`, `dashboard-fog` in one row. This row is the case in one look: put it high.

### 4. From grey to Horizon

> Three versions of the same screen. The grey one settled what stands where. The first colour version, v1.0, was released and then replaced. The structure survived both.

*Pictures:* `was-grey-dashboard`, `was-v1-dashboard`, `dashboard`.

### 5. The promise you can watch

> On the home page the headline says "See how the team is, not who said it." As you scroll, the letters of "not who said it" fall behind the hills. What is left is "See how the team is". At the end of the page the letters rise again.
>
> With reduced motion switched on, nothing moves and nothing is missing.

*Pictures:* `home`, `home-falling`, `home-end`. A film is better here than a still.

### 6. A hard week

> The easy screens show 7.4 and a sunset. The product earns its money in the week the team drops for the second time. Then it says so in one word, shows the five weeks, and offers one step: a short message to everyone. It never says who.

*Pictures:* `pulse-dip`, `dashboard-dip`.

### 7. A system that holds 140 pages

> Every page is built from the same 40 components and 5 patterns, in a light and a dark theme. A page holds no styles of its own, and a script checks that.

*Pictures:* `system`, `notifications` (the switch is day and night), `dashboard-night`.

### 8. How I worked with AI

> I set the direction, chose between options and approved every batch. Claude Code wrote the pages and the checks. Codex read the same files on its own and looked for contradictions. Three rounds of audit logged 103 findings, each with a status. One of them was a fault that the AI itself had made.

Say this plainly. It is a strength of the case, and a reader who opens the repository will see it anyway.

### 9. Still open

> Nobody has used Brio yet. 65 percent participation is a target, not a result. The next step is a test with real teams, and it can still prove the idea wrong.

## Numbers

| Number | What it is | Where |
|---|---|---|
| 47 | screens | `design/_nav.js` |
| 140 | pages with their states | `design/*.html` without `overview.html` |
| 54 | pages specified before a wireframe | `ia/docs/pages/` |
| 40 and 5 | components and patterns | `design/system/components/`, `design/system/patterns/` |
| 2 | themes, light and dark | `design/system/tokens.css` |
| 54 | decisions written down with their reasons | `docs/decisions.md` |
| 103 | findings in three rounds of audit | `design/kit/docs/audit-rounds.md` |
| 0 of 8260 | frames that overflow, from 320 to 1600 wide | `design/kit/tools/sweep.mjs` |
| 5 | answers before any score appears | D-01 |

`54` stands twice by chance: do not put both in one row.

**Not results:** 65% participation, 40% as the floor, $5 a seat. They are hypotheses. Keep the `[?]`.

## Pictures

All in `case/media/`, without the panel of the prototype. Laptop 2000 by 1250, phone 780 by 1520, the sizes that the portfolio already uses.

| File | What it shows |
|---|---|
| `home`, `home-night` | Home page, light and dark |
| `home-falling`, `home-end` | The letters fall behind the hills; the end of the page |
| `dashboard`, `dashboard-night` | A steady week |
| `dashboard-dip`, `dashboard-fog` | A dip; an open week |
| `pulse`, `pulse-dip` | The full read of a week |
| `owner` | What the owner sees |
| `programs`, `pricing`, `privacy-page`, `notifications` | Library, plans, security page, the day and night switch |
| `system`, `handoff` | The design system and the hand-off page |
| `was-grey-dashboard`, `was-v1-dashboard`, `was-v1-home` | Before |
| `home-phone`, `privacy-phone`, `question-phone`, `done-phone`, `dashboard-phone` | Phone |
| `og.jpg` | Share picture, 1200 by 630 |

**Films worth recording:**

1. **Hero, about 20 seconds:** the home page scrolled slowly from the top to "Look up on Friday."
2. **The check-in on a phone, about 10 seconds:** the two sentences, the question, "Good", the last screen.
3. **The switch, 4 seconds:** a loop of moon to sun with the pointer on it.

## Links

- [The product](https://sergiodesign4u-dot.github.io/brio/design/index.html)
- [A steady week](https://sergiodesign4u-dot.github.io/brio/design/dashboard.html), [a dip](https://sergiodesign4u-dot.github.io/brio/design/dashboard-alert.html), [an open week](https://sergiodesign4u-dot.github.io/brio/design/dashboard-open.html)
- [The check-in](https://sergiodesign4u-dot.github.io/brio/design/checkin-privacy.html)
- [The design system](https://sergiodesign4u-dot.github.io/brio/design/kit/overview.html)
- [Why it looks like this](https://sergiodesign4u-dot.github.io/brio/design/concept/redesign.html)
- [The hand-off](https://sergiodesign4u-dot.github.io/brio/handoff/handoff.html)
- [The repository](https://github.com/sergiodesign4u-dot/brio)

## For the agent that updates the portfolio

Copy this as the task.

> Update the Brio case. Read `case/docs/case-brief.md` in the Brio repository first: it is the source of facts, copy and pictures. Then read this project's own README and its rules for cases.
>
> 1. Edit `docs/cases/brio.py`, never `work/brio.html`: the page is generated.
> 2. Change every row of "What changed since the live case". Look for the old words in these places too: the Brio row of `index.html`, `llms.txt`, the Brio part of `docs/case-briefs-2026-09.md`, point 6 of `docs/plan.md` and `docs/status.md`, the share card.
> 3. Put the row of three skies (steady, dip, fog) as high as the layout allows. Colour first, documents second.
> 4. Take the stills from `case/media/`. If you record films, `_design-proto.cjs` does not hide the panel of the new version. Add `.ds-panel{display:none!important}`, `--ds-w:0px` and `body{padding-left:0!important}`.
> 5. The skies are WebGL. Record with the graphics chip on, or the film will stutter.
> 6. Keep the `[?]` on 65%, 40% and $5. Do not write that anyone used the product.
> 7. Show me the page before you deploy.

## What not to say

- That the product has users, customers or results.
- That it is compliant with a law. No lawyer has read the texts.
- That it works with a screen reader. Contrast, keyboard and zoom were checked by script; a screen reader was not tried.
- That it is an application. It is a clickable product: every state is a page, and nothing is stored.
