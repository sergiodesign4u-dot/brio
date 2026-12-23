---
name: Brio
description: Employee wellbeing for a small company with no HR team, where the privacy boundary is the product.
colors:
  white: "#FFFFFF"
  lilac-50: "#F5F1F8"
  plum-900: "#1B0A2E"
  plum-600: "#5F526E"
  plum-500: "#857892"
  plum-200: "#DDD6E3"
  sun-600: "#DB3F1C"
  sun-500: "#FF5C3D"
  sun-100: "#FFE1D6"
  glow-200: "#FFE9A8"
  cream-50: "#FFF1E2"
  red-700: "#B3261E"
  red-50: "#FDEEEC"
  plum-950: "#120A24"
  plum-850: "#1F1436"
  plum-750: "#3A2C50"
  plum-450: "#8D7CA3"
  plum-300: "#B9A9C4"
  sun-400: "#FF7A5C"
  sun-900: "#54233A"
  red-300: "#FF9B91"
  red-950: "#3A1624"
  plum-a13: "rgba(95, 82, 110, .13)"
  plum-a45: "rgba(27, 10, 46, .45)"
  cream-a14: "rgba(255, 241, 226, .14)"
  black-a60: "rgba(0, 0, 0, .60)"
typography:
  display:
    fontFamily: "Funnel Display, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.25rem, 1.40625rem + 3.75vw, 4rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  read:
    fontFamily: "Funnel Display, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.5rem, 1.796rem + 3.125vw, 4rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.03em"
  metric:
    fontFamily: "Funnel Display, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  title:
    fontFamily: "Funnel Display, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Funnel Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  ui:
    fontFamily: "Funnel Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1
  label:
    fontFamily: "Funnel Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    letterSpacing: "0"
  # documentation chrome only, never the product: the stand sets code and markup samples
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "12px"
    fontWeight: 400
rounded:
  xs: "3px"
  sm: "4px"
  md: "12px"
  lg: "20px"
  full: "999px"
spacing:
  s1: "4px"
  s2: "8px"
  s3: "12px"
  s4: "16px"
  s5: "20px"
  s6: "28px"
  s7: "40px"
  page-top: "clamp(16px to 28px over 360 to 520)"
  page-x: "clamp(16px to 20px over 360 to 520)"
  page-bottom: "clamp(28px to 40px over 360 to 520)"
components:
  button-primary:
    backgroundColor: "{colors.plum-900}"
    textColor: "{colors.white}"
    typography: "{typography.ui}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
    height: "52px"
  button-plain:
    backgroundColor: "{colors.white}"
    textColor: "{colors.plum-900}"
    typography: "{typography.ui}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
    height: "52px"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.plum-900}"
    rounded: "{rounded.lg}"
    padding: "20px"
  pulse-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.plum-900}"
    typography: "{typography.read}"
    rounded: "{rounded.lg}"
    padding: "28px"
  privacy-strip:
    backgroundColor: "{colors.lilac-50}"
    textColor: "{colors.plum-900}"
    typography: "{typography.ui}"
    rounded: "{rounded.md}"
    padding: "12px 16px 12px 42px"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.plum-900}"
    typography: "{typography.ui}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  badge-outcome:
    backgroundColor: "{colors.sun-100}"
    textColor: "{colors.plum-900}"
    rounded: "{rounded.full}"
    size: "clamp(2.75rem, 1.0625rem + 7.5vw, 3.5rem)"
  tag-alert:
    backgroundColor: "{colors.white}"
    textColor: "{colors.red-700}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
---

# Design System: Brio

*Written at stage 07 from the real code of the coloured screens in `design/`, and rewritten at stage 08 when the flat kit became a system.*

*Origin of the values: the brand recorded at stage 06 in `DESIGN-artifacts.md`. Brand decisions are not rewritten here, they are unfolded into the values the product actually runs on. Every token below carries its origin, carried across from `DESIGN-artifacts.md` as it stands, and now living in the comment beside its semantic role in `design/system/tokens.css`.*

## Overview

*Rewritten in December 2026 for Horizon, the direction the user chose on the 23rd (D-43). Before it the product had one blue on light paper; that language is in git, tag v1.0.*

Brio is operated by somebody who was handed "people stuff" without being trained for it, and answered by employees who have to believe a privacy promise made by their own employer. So the picture carries the promise: a team is a landscape, and in a landscape nobody can point at a person.

**Creative north star: loud sky, quiet ground.** The sky says how the week went: a sunset when the team is steady, rain when it dips, fog while a check-in is open, night in the dark theme. Under it the ground is plain, and forms, lists and tables stand there without a picture. A dip is still called a dip, and the word stands beside the weather.

Still not ours: cream and sage with blobs, faces and emoji, motivational tone, stock SaaS polish.

## Colors

A primitive says what the value is; a role says why the colour is here; a sky says how the week went. A component reads only a role. The file is `design/system/tokens.css`, the live page is `design/kit/color.html`. The solid button is the ink of the nearest ridge, not the sun.

### Primitives

| Token | Value | What it is |
|---|---|---|
| `--white` | `#FFFFFF` | the ground of every page, light |
| `--lilac-50` | `#F5F1F8` | a surface sunk into the ground |
| `--plum-900` | `#1B0A2E` | the nearest ridge at sunset: ink and the solid button |
| `--plum-600` | `#5F526E` | the same plum, secondary ink |
| `--plum-500` | `#857892` | the boundary of a control |
| `--plum-200` | `#DDD6E3` | hairline |
| `--sun-600` | `#DB3F1C` | the sun where it has to be read as a line or a glyph on white |
| `--sun-500` | `#FF5C3D` | the sun itself, a fill |
| `--sun-100` | `#FFE1D6` | the sun as a soft plate |
| `--glow-200` | `#FFE9A8` | the disc of the sun: the solid button at night |
| `--cream-50` | `#FFF1E2` | ink at night and on a dark sky |
| `--red-700` | `#B3261E` | alert |
| `--red-50` | `#FDEEEC` | alert, a soft plate |
| `--plum-950` | `#120A24` | the ground at night |
| `--plum-850` | `#1F1436` | a surface sunk into the night |
| `--plum-750` | `#3A2C50` | hairline at night |
| `--plum-450` | `#8D7CA3` | the boundary of a control at night |
| `--plum-300` | `#B9A9C4` | secondary ink at night |
| `--sun-400` | `#FF7A5C` | the sun at night |
| `--sun-900` | `#54233A` | the sun as a soft plate at night |
| `--red-300` | `#FF9B91` | alert at night |
| `--red-950` | `#3A1624` | alert plate at night |
| `--plum-a13` | `rgba(95, 82, 110, .13)` | loading only |
| `--plum-a45` | `rgba(27, 10, 46, .45)` | the dialog ground |
| `--cream-a14` | `rgba(255, 241, 226, .14)` | loading only, night |
| `--black-a60` | `rgba(0, 0, 0, .60)` | the dialog ground at night |

### Roles, both themes, measured

| Role | Paints | Light | Night | Against | Light ratio | Night ratio | Threshold | Verdict |
|---|---|---|---|---|---|---|---|---|
| `--text-primary` | ink | `--plum-900` | `--cream-50` | `--bg-page` | 18.59 | 17.30 | 4.5 | passes |
| `--text-secondary` | ink | `--plum-600` | `--plum-300` | `--bg-page` | 7.20 | 8.71 | 4.5 | passes |
| `--text-on-action` | ink | `--white` | `--plum-900` | `--bg-action` | 18.59 | 15.47 | 4.5 | passes |
| `--text-alert` | ink | `--red-700` | `--red-300` | `--bg-page` | 6.54 | 9.45 | 4.5 | passes |
| `--glyph-strong` | glyph | `--plum-900` | `--cream-50` | `--bg-page` | 18.59 | 17.30 | 3 | passes |
| `--glyph-action` | glyph | `--sun-600` | `--sun-400` | `--bg-page` | 4.43 | 7.48 | 3 | passes |
| `--glyph-alert` | glyph | `--red-700` | `--red-300` | `--bg-page` | 6.54 | 9.45 | 3 | passes |
| `--bg-page` | fill | `--white` | `--plum-950` | `--bg-page` | 1.00 | 1.00 | 3 | by its line or its word, not by this fill |
| `--bg-surface` | fill | `--white` | `--plum-950` | `--bg-page` | 1.00 | 1.00 | 3 | by its line or its word, not by this fill |
| `--bg-recessed` | fill | `--lilac-50` | `--plum-850` | `--bg-page` | 1.12 | 1.11 | 3 | by its line or its word, not by this fill |
| `--bg-control` | fill | `--white` | `--plum-950` | `--bg-page` | 1.00 | 1.00 | 3 | by its line or its word, not by this fill |
| `--bg-action` | fill | `--plum-900` | `--glow-200` | `--bg-page` | 18.59 | 15.96 | 3 | passes |
| `--bg-mark` | fill | `--sun-500` | `--sun-400` | `--bg-page` | 3.07 | 7.48 | 3 | passes |
| `--bg-accent-soft` | fill | `--sun-100` | `--sun-900` | `--bg-page` | 1.24 | 1.53 | 3 | by its line or its word, not by this fill |
| `--bg-alert-soft` | fill | `--red-50` | `--red-950` | `--bg-page` | 1.13 | 1.21 | 3 | by its line or its word, not by this fill |
| `--line-hairline` | line | `--plum-200` | `--plum-750` | `--bg-page` | 1.42 | 1.51 | 3 | by its line or its word, not by this fill |
| `--line-control` | line | `--plum-500` | `--plum-450` | `--bg-page` | 4.12 | 5.07 | 3 | passes |
| `--line-action` | line | `--plum-900` | `--glow-200` | `--bg-page` | 18.59 | 15.96 | 3 | passes |
| `--line-alert` | line | `--red-700` | `--red-300` | `--bg-page` | 6.54 | 9.45 | 3 | passes |
| `--text-hover` | ink | `--plum-900` | `--cream-50` | `--bg-page` | 18.59 | 17.30 | 4.5 | passes |
| `--line-hover` | line | `--plum-900` | `--cream-50` | `--bg-page` | 18.59 | 17.30 | 3 | passes |
| `--color-focus` | line | `--sun-600` | `--sun-400` | `--bg-page` | 4.43 | 7.48 | 3 | passes |
| `--bg-tile` | fill | `--white` | `--cream-50` | `--bg-page` | 1.00 | 17.30 | 3 | by its line or its word, not by this fill |
| `--text-tile` | ink | `--plum-900` | `--plum-900` | `--bg-tile` | 18.59 | 16.76 | 4.5 | passes |
| `--bg-tile-on` | fill | `--plum-900` | `--plum-950` | `--bg-page` | 18.59 | 1.00 | 3 | by its line or its word, not by this fill |
| `--text-tile-on` | ink | `--cream-50` | `--cream-50` | `--bg-tile-on` | 16.76 | 17.30 | 4.5 | passes |
| `--bg-deep` | fill | `--plum-900` | `--plum-850` | `--bg-page` | 18.59 | 1.11 | 3 | by its line or its word, not by this fill |
| `--text-deep` | ink | `--cream-50` | `--cream-50` | `--bg-deep` | 16.76 | 15.63 | 4.5 | passes |
| `--bg-skeleton` | fill | `--plum-a13` | `--cream-a14` | `--bg-page` | 1.21 | 1.41 | 3 | by its line or its word, not by this fill |
| `--bg-overlay` | fill | `--plum-a45` | `--black-a60` | `--bg-page` | 3.05 | 1.06 | 3 | by its line or its word, not by this fill |

### The skies

`--sky-top`, `--sky-hor`, `--sky-sun`, `--sky-far`, `--sky-near`, `--sky-haze` and `--sky-ground`, chosen by `data-sky`: `steady`, `dip`, `open`, each with a night, and one for every program. On a stage the ink roles are redefined for the weather. Text over a picture is measured from its pixels.

**There is no success colour, on purpose.** Voice principle P3 and decision D-16: a good week is weather too, and nobody is congratulated.

## Typography

**Funnel Display** speaks, **Funnel Sans** is read. Headings, the word of the week and numbers are Display at 500 with tight tracking: size raises the voice, not weight. Labels are in sentence case. Figures are tabular.

| Token | Value | Where |
|---|---|---|
| `--text-11` | `0.6875rem` | 11px |
| `--text-12` | `0.75rem` | 12px |
| `--text-13` | `0.8125rem` | 13px |
| `--text-14` | `0.875rem` | 14px |
| `--text-15` | `0.9375rem` | 15px |
| `--text-16` | `1rem` | 16px |
| `--text-20` | `1.25rem` | 20px |
| `--text-24` | `1.5rem` | 24px |
| `--text-32` | `2rem` | 32px. The wordmark |
| `--text-display` | `clamp(2.25rem, 1.40625rem + 3.75vw, 4rem)` | 36 to 64px, 360 to 1107. The page heading |
| `--text-read` | `clamp(2.5rem, 1.796rem + 3.125vw, 4rem)` | 40 to 64px, 360 to 1128. The score word inside a card |
| `--text-hero` | `clamp(2.5rem, 1.234rem + 5.625vw, 5.5rem)` | 40 to 88px, 360 to 1213. The first heading of a public page |
| `--text-section` | `clamp(1.75rem, 1.328rem + 1.875vw, 3rem)` | 28 to 48px, 360 to 1427. The heading of a part |
| `--text-code` | `clamp(3.5rem, 1.4545rem + 9.0909vw, 6rem)` | 56 to 96px, 360 to 800. The error code on 404 and 500 |
| `--text-badge` | `clamp(1.375rem, 0.8125rem + 2.5vw, 1.625rem)` | 22 to 26px, 360 to 520. The outcome badge glyph |
| `--text-word` | `max(3rem, min(1rem + 21cqi, 29svh))` | the word of the week: Steady, Dipping |
| `--text-word-long` | `max(2.75rem, min(.5rem + 17cqi, 29svh))` | the same for two words: Open week |
| `--text-giant` | `clamp(3.25rem, 1.42rem + 8.1cqi, 10rem)` | 52 to 160px. The landing page heading, a question, a story step |
| `--text-huge` | `clamp(4.5rem, 3.09rem + 6.25cqi, 10rem)` | 72 to 160px. One number that stands alone |

## Layout

- **Content column** `--container-page: 71.25rem` (1140px; named `--size-content` until stage 10), centred, with the app bar and the footer rules running full bleed so the page reads as one surface rather than a stack of boxes. Origin: technical decision.
- **Focused column** `--size-narrow: 30rem` (480px) for the employee check-in: one question, one action, under thirty seconds. Origin: layout direction 01, kept for the check-in when direction 02 was chosen for the operator (D-15).
- **Column measures inside a page**, stage 12: `--size-col: 35rem` (560px) for a form, `--size-col-lg: 45rem` (720px) for a list. Origin: the 520, 560 and 720px of the grey originals.
- **The operator layout is two columns**, `1.6fr` main and `1fr` rail, one column first and both side by side in a place over 42.5rem, a container query on the content column since stage 10 (42.5rem is the content column of a 720px screen; the width story is in `design/kit/docs/responsive.md`). Origin: layout direction 02, the working desk (D-15). The pulse, the participation, the privacy line and the next program are on one screen without scrolling.
- **Spacing is a 4px scale**, `--space-1` to `--space-7` (4, 8, 12, 16, 20, 28, 40 pixels at the default root; rem since stage 10, so the rhythm follows the reader's font size). Origin: attribute A3, restraint carried by rhythm rather than by decoration. Three named insets are derived from the icon size rather than from the scale: `--space-icon-inset` 42, `--space-icon-inset-sm` 26, `--space-icon-stack` 34. The page inset ramps instead of jumping: `--space-page-top` 16 to 28, `--space-page-x` 16 to 20, `--space-page-bottom` 28 to 40, over 360 to 520 (stage 10).
- **Touch targets** are at least `--size-touch: 44px`. Origin: technical decision, WCAG 2.5.5, found by audit at stage 06 step 8 when controls stood at 41.
- **Mobile chrome:** the shared roadmap is a fixed 52px bar under 900px and a 220px left rail above it. That is portfolio chrome, not product chrome.

## Responsive

*Stage 10. One layout that breathes, not a phone, a tablet and a desktop version. The full reasoning, the census, the audit of every screen and the critique: `design/kit/docs/responsive.md`, shown on `design/kit/responsive.html`.*

- **Three ways, in this order.** Fluid first (`clamp()` in rem, `%`, `auto-fill`, `flex-wrap`), then the container and the measure (`max-width`, `ch`, `@container`), and a breakpoint only where neither can do it, with the reason written down. Origin: technical decision, the ladder of stage 10.
- **One breakpoint, named by what changes.** `--bp-shell-wide: 45rem` (720px at the default root): the shell changes form there and nowhere else. The app tabs leave the bottom bar for the app bar, the public header shows its links, the sign up form gets its proof panel, the public footer stands in one row of four. Why here: below 45rem the auth form column falls under 20rem, the width the same form has on a phone. In rem, so it moves with the reader's own font size (at 200% text the shell stays narrow until 1440px). Origin: audit rows 2.0 and 2.1 plus every operator node, `responsive.md` Registry of breakpoints. Rejected: 768 and 1024 (devices, not content), 520 and 760 (a size and a place question, and a second shell).
- **The shell is form A.** The four operator tabs move into the app bar; there is no rail, because the navigation model of `ia/docs/sitemap.md` has four top-level items and no permanent second level. One navigation carrier at every width, checked by computed style and by Tab. Origin: stage 10 step 3, the user's choice.
- **Components answer to their place, not the screen.** The content column `.wf-content` declares `container-type`; seven rules measure it, on three thresholds, each the content column of a screen width the product already switched at: 30rem (Alert banner, Outcome head), 42.5rem (Content grid, `.wf-grid4`, `.wf-contact`, Feature section) and 45rem (Hero). Origin: stage 10 step 4, `responsive.md` Container thresholds.
- **Measure.** Running text stops at `--container-text: 60ch` (the hero lead 62ch, the state sentence 46ch, the pulse sentence 44ch); the page column at `--container-page: 71.25rem`. A measured block in a centred place is centred as a block too. Origin: technical decision, two defects of stage 10 (the closing band, the micro after a block button).
- **Type and inset ramp, never switch.** The six display steps are `clamp()` with a rem term, equal to the stage 08 scale at 360. The outcome badge (44 to 56px) and the page inset (16 to 28 / 20 / 40px) ramp over 360 to 520. No font size inside a query. Origin: WCAG 1.4.4, `tokens-audit.md`.
- **The screen holds no width.** No `@media` in a screen file, ever: adaptation lives in a token, a component, a pattern or the shell (`architecture.md` Contribution to the system, `design/system/CLAUDE.md` rule 7). Origin: the inline style of stage 04, which this rule prevents from happening again at stage 12.

## Motion

*Stage 11. The census, the inventory of moments, the measurements and the reasons: `design/kit/docs/motion.md`, shown live on `design/kit/motion.html`.*

Motion does one of three jobs, or it is not there: **answer** (the action was taken), **link** (where this came from), **status** (work is still going on). 13 of 38 components move and none of the patterns does.

| Token | Value | Job | Origin |
|---|---|---|---|
| `--dur-fast` | 150ms | answer: hover, selected, the chevron | the one duration the product had before the stage |
| `--dur-base` | 220ms | link inside a component, and the dialog leaving | about one and a half times the answer |
| `--dur-slow` | 320ms | link, a large element: the dialog arriving | the same step up again |
| `--dur-loop` | 1600ms | status: the skeleton, nothing else | the user, stage 11 step 1 |
| `--ease-standard`, `--ease-enter`, `--ease-exit` | three curves, no overshoot | answers and the loop, arriving, leaving | the job; Brio is calm |
| `--move-md` | .75rem (12px) | the dialog rises | half of the reference |
| `--opacity-loop` | .6 | the low point of the skeleton | the reference, made quieter |

- **They have no theme pair.** A duration is not a colour.
- **Cheap properties only:** `transform`, `opacity`, and the colour of ink, fill and border. Never `width`, `height`, `top`, `left`, `margin`, `padding`, and never `transition: all`.
- **At once, with no motion:** a focus ring, an underline, an error, a success, an empty state, a change of document, the change of the shell at 45rem.
- **Less motion is a duty.** `prefers-reduced-motion` redefines the tokens in `tokens.css`, so a component that reads them obeys. A loop is stopped and not shortened. The state always arrives.

## Elevation & Depth

**No shadows.** Depth lives in the sky, where the ridges stand one behind another. On the ground a surface is told by a hairline and by space, which is the Apple restraint recorded in `references.md`: elevation through tonal contrast rather than through floating. Origin: attribute A3.

A consequence worth stating, and stage 08 tested it: a card is told apart from the page by one hairline and one step of tone. If a component ever needs a shadow to be legible, the composition is wrong before the shadow is.

## Shapes

**At stage 08 the four purposeful radius names became a scale**, for the same reason as the type steps: a radius named after its first use invites the second use to invent a name. No value moved.

| Token | Value | Where it is read | Origin |
|---|---|---|---|
| `--radius-md` | 12px | buttons, inputs, tabs, the privacy strip | Horizon, D-43 |
| `--radius-lg` | 20px | cards, panels, images | Horizon, D-43 |
| `--radius-full` | 999px | badges and pills only, never a button | attribute A3: a pill button would start shouting |
| `--radius-sm` | 4px | the alert tag, skeleton lines | technical decision |
| `--radius-xs` | 3px | one bar of the trend spark | technical decision, the smallest shape in the language |

**Line width is two primitives**, named at stage 08 because the focus ring stopped being a literal there: `--line-1` 1px for every border in the product, `--line-2` 2px for the focus ring and the current tab underline.

**Icons** are Solar linear, one weight, stroke 1.5 on the 24px grid, inlined as SVG or painted from a CSS mask so the markup of a coloured copy stays identical to its grey original. No icon font, no runtime CDN. Origin: icon language in `DESIGN-artifacts.md`.

## Components

Each entry is what the code actually does today on `design/dashboard.html`, its six states, and the eight screens of the employee check-in.

- **Stage, Sky, Ridge.** The top of a screen. The ridge runs through the scores of five weeks, which stand in the markup as text. Pages: `design/kit/stage.html`, `sky.html`, `ridge.html`.
- **Action button.** Solid in the ink of the ridge, `--glow-200` at night, 12px radius, 52px high, one per screen. The outline button has a boundary of 4.12 and more. The ring of focus is never removed.
- **Card.** The ground, 20px radius, one hairline. On a screen with a sky the parts of a page are told by space and not by cards.
- **Status and switch.** A dot and a word. The switch is a small horizon: the sun is up, or it is behind the hill, and On or Off is written beside it.
- **Pulse card.** The read, its interpretation, then the next step, where the read stands in a card.
- **Privacy strip.** Paper inside a white card, 8px radius, a shield drawn from a CSS mask in the action colour, text at `--size-ui`. It carries the mechanism sentence and it repeats on almost every screen. Origin: attribute A2, voice P2.
- **Alert banner.** White, hairline, the warning icon and the tag in `--color-alert`, the sentence in ink. It wraps in a place of 30rem or less (a container query since stage 10) rather than pushing the page sideways. Origin: voice P3, a dip is stated and never dramatised.
- **State block.** A centred title, a muted sentence under it, and the action. The error variant carries the warning icon above the title, selected through the `aria-label` the wireframe already had. Origin: attribute A1.
- **Outcome badge.** A circle in the soft accent with an ink glyph, 44px at 360 growing to 56px at 520 (one fluid token since stage 10). There is no green here. Origin: voice P3, decision D-16.
- **Form field.** Label at `--size-label` in ink, input with an 8px radius and a `--color-line-strong` border, hint in muted under it. The focus ring is the action colour. The radio option is a full-width row; the chosen one takes the action colour on its border. Origin: attribute A1 and the wireframe structure.
- **Trend spark.** Five bars, `--size-bar` wide, soft accent with the last two in the action colour, 56px tall. It shows the shape of five cycles and no axis, because the interpretation is written beside it in words. Origin: attribute A4.
- **Claims list and the proof disclosure.** The five mechanism claims as rows in one card, and a `details` block that opens the actual owner view. It carries a chevron in the action colour, because proof that nobody opens is a promise again. Origin: attribute A2.

## Do's and Don'ts

**Do**

- Take the weather from the state, and write the word beside it.
- Put one solid button on a screen.
- Write the number and its meaning together, always.
- Show the privacy mechanism where data is asked for: aggregate only, minimum of 5, no live count.
- Keep the ground plain, so the sky can be loud.

**Don't**

- No sky behind a form, a table or a paragraph, and no text across the sun unless it is as large as a heading.
- No weather for decoration. Rain where nothing dipped is a false signal.
- No gradient and no shadow outside a sky.
- No celebration: no green, no exclamation, no confetti.
- Do not style a screen. A value written on the page is a second copy, and drift starts there.

## Documentation chrome is not the product

The stands, `design/overview.html`, `design/kit/kit.html`, `design/concept/concept.html` and `design/concept/directions.html`, are project artefacts rather than product surfaces. They carry their own page chrome, prefixed `o-`, `k-` and page-local, and it uses a slightly larger heading scale than the product ramp above: page titles at `clamp(30px, 4vw, 42px)`, section titles at `clamp(20px, 3vw, 30px)`, and a monospace family for code. That is deliberate: a document that reads like the product it documents is harder to read as a document.

The mechanical detector flags these as sizes off the ramp, and it is right about the fact and wrong about the verdict. They are recorded here so the flag is a known one rather than a new one, and so nobody snaps them into the product scale by reflex. **Product screens carry none of this**: every value on a screen in `design/` comes from `design/system/index.css`.

**Two further pieces of documentation chrome, declared here so the detector flag is a known one.** The stand sets code samples and markup blocks in `ui-monospace, SFMono-Regular, Menlo, monospace`, which is not a product family and never appears on a screen. And the stand's own layout carries plain lengths of its own (a 244px panel, a 900px reading column, measures in `ch`, tile heights). That is deliberate: a stand that reached for a product token it does not mean would start documenting a system it is not part of. The boundary is written into `design/kit/_page.css` at the top of the file.

---

## Tokens still to be checked

**Closed at stage 08.** The list stood as: `--radius-sm`, `--size-h2`, `--size-body`, `--size-ui`, `--size-micro`, `--size-eyebrow`, and the geometry group `--size-skel-line`, `--size-skel-block`, `--size-skel-act`, `--size-control-h`. Every one was audited: the type names folded into the scale, the geometry kept its own names because a skeleton height is not a type step, and all 83 variables were checked for an origin. **One value turned out to have none anywhere**, `--size-logo-h: 34px`, found independently by both instruments; its origin was recovered as the pair of `--size-logo-w` and written down.

Nothing replaces this list. What stage 08 leaves open is in `design/kit/docs/backlog.md`, and it is a different kind of thing: five classes that stand on two or more still grey screens and that the stage 07 inventory never recorded, plus breakpoints and motion, which belong to stages 10 and 11.

## State tokens

*Born at stage 08 step 5 with the button, the first component that wears them, and born paired.*

| Token | Light | Dark | What it is | Measured against | Light ratio | Dark ratio | Threshold |
|---|---|---|---|---|---|---|---|
| `--text-hover` | `--ink-900` | `--slate-200` | a link under the pointer | `--bg-surface` | 16.86 | 13.65 | 4.5, ink |
| `--line-hover` | `--slate-600` | `--slate-400` | the border of a bordered control under the pointer | `--bg-surface` | 6.19 | 7.07 | 3.0, line |
| `--color-focus` | `--blue-600` | `--blue-400` | the keyboard ring, `focus-visible` only, on every control and, since stage 09 step 5, every link | `--bg-surface` | 4.53 | 8.01 | 3.0, line |
| `--color-focus` | `--blue-600` | `--blue-400` | the same ring on the page ground | `--bg-page` | 4.27 | 8.81 | 3.0, line |
| `--opacity-disabled` | `.45` | `.5` | a control that cannot be pressed, muted rather than repainted | not a colour | | | none |

*The ratios are the ones measured for the semantic roles above, where each state token also has its row; they are repeated here so the pair of a state can be read in one place.*

**A state does not move the layout.** Hover and active change fill, ink and border colour. They do not shift the element, do not change its size, and do not add a border where there was none.

## Contribution to the system

The product language grows in one direction only: **from the system to the screen.** A screen in `design/` is assembled from `design/system/index.css` and declares nothing of its own, so when a screen needs something the system does not have, the system grows first and the screen wears the result.

- **A new value** becomes a token at its own level in `design/system/tokens.css`: a colour as a semantic role with its contrast measured, a raw size as a primitive. A state token is declared in both themes at once, or it does not exist.
- **A new component** arrives as five things together: its css file, its page on the stand with its states in both themes, its row in the stand registry and in the inventory with its level, and its `@import` in the group of its level.
- **A new composition** becomes a pattern only once it stands on three screens of the product. A pattern arranges components and tokens and adds no colour and no value of its own.
- **A new movement** joins the css of the component or the pattern it belongs to and reads the motion tokens. A screen carries none, and a new duration is decided by the user.
- **A new usage rule** is written once, with the place it comes from, and shown on every component page it names.

The full rule, with the address of each kind, is the section "Contribution to the system" in `design/kit/docs/architecture.md`, visible on `design/kit/architecture.html`.

## Sources

- `design/concept/docs/concept.md` - the attributes A1 to A5 and the designer's taste, the only place a visual decision may be traced to.
- `design/concept/docs/references.md` - Signal as the base, restraint from Apple, product-as-proof from 1Password, mechanism content from Culture Amp and Oura.
- `DESIGN-artifacts.md` - the stage 06 draft: identity, palette sampled from pixels, typography, icon language, UI tone. It stays as the first source and is not edited into a second product document.
- `design/system/tokens.css` - where the values physically live. It arrived from `design/_theme.css` at stage 06 and `design/kit/kit.css` at stage 07, by file moves, and was split into two levels at stage 08. That file no longer exists.
- `design/kit/docs/architecture.md` - the rules of the system: the two ladders, the two folders, how the theme and the states work, and how to add a component.
- `design/kit/docs/tokens-audit.md` - the audit the split was made from, and the three lists of named changes.
- `voice/docs/voice.md` - the text on any surface is governed there, not here.
