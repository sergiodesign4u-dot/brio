# design/system - rules

1. **Two levels of token, not three.** primitive holds values, semantic holds roles; a component token is created point by point and argued for, never as a blanket layer. Two roles are two tokens even at the same value if they can ever diverge; one single usage is not yet a role.
2. **Colour only through a role, geometry straight from primitive.** A component that reads `--blue-600` directly is the hole the first theme finds; `--space-*`, `--radius-*`, `--size-*`, `--text-*`, `--line-*`, `--weight-*`, `--leading-*` have nothing to override.
3. **Anything new is born here first, then on a screen.** A new component is five things: css here, a page in `design/kit/`, a row in `design/kit/_nav.js` and in `design/kit/docs/inventory.md` with its level, and an `@import` in `index.css` **in the group of its own level, never at the end**.
4. **A state is a token, not a style in a class.** `:hover` reads `--text-hover` or `--line-hover`, `:focus-visible` reads `--color-focus`, `:disabled` reads `--opacity-disabled`. No new hex and no new number in a class.
5. **A role or a state token has a value in `:root` and in `[data-theme="dark"]`, or it is a defect.** The pair is not a mirror: it takes another step of the ramp.
6. **A pattern exists from three grey screens** and lives in `patterns/`, imported after every component. It is assembled from components and tokens with no style of its own; needing one means a component or a variant is missing, and that comes first.
7. **No html here and no stand styles here.** The showcase lives in `design/kit/`, the prototype chrome in `design/_proto.css`. Detail and reasoning: `design/kit/docs/architecture.md`.
