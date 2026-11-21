---
id: doc-5
title: "Stylesheet rules"
type: guide
---

Full performance rules with examples: `src/scss/README.md`.

## Selectors

- Twitch's class names are mostly generated (`Layout-sc-…`) and change without notice. Target stable hooks: BEM-like classes, `data-a-target`, `data-test-selector`, ARIA roles, or structure with `:has()`.
- `:has()` inside `:has()` is invalid.
- Almost every declaration needs `!important`.

## Tokens

- Use `--rs-*` tokens (`base/_tokens.scss`): spacing, shelf rhythm (`--rs-shelf-head`, `--rs-shelf-gap`), page gutter (`--rs-page-inset`), panel gap (`--rs-panel-gap`), radii, type scale, palette.
- Twitch sets `1rem = 10px`.
- A radius is a `--rs-radius-*` token or a raw value times `--rs-round` (popup corner setting, `data-rs-round="0|1|2"`, soft default). Circles (`50%`) stay.
- On a rounded element, a border goes all round or not at all.

## Firefox

Same files in Firefox 140+: only CSS both engines support; add the `-moz-` twin of any `-webkit-` pseudo-element in the popup.

## Performance

Why: one wrong-shaped selector made the page restyle on every chat change (45 % of CPU time in style on a busy chat, 2 % without the extension).

- A `:has()` on a bare tag or `*` carries a `:where(.scope *)` guard.
- So does a bare-tag subject after a position or sibling test.
- A guard's scope is a class, id or stable attribute, never `[class…]`, `[style…]` or an `aria-` state, and as small a container as possible.
- No nesting under a selector list holding `:has()`, no nested `&:hover` / `&.x` / `& + x` under a `:has()` parent.
- No generated class name ahead of a broad subject: mark the element via `HOOKS` and select `[data-rs-hook~="name"]`.
- A `:has()` goes on the element styled, not an ancestor or an ancestor's sibling.
- Page state is an attribute from `content.js`, not a `:has()` on a large container.
- No position test followed by a sibling combinator with a broad subject.

## Check

- `scripts/check-selectors.mjs` compiles the sheet in memory and fails on a new selector of a forbidden shape. Runs as an editor hook after each edit under `src/scss/`.
- `scripts/selector-baseline.json`: tolerated selectors. `--update-baseline` only when one was removed or is deliberate.
- After an edit, `npm run build` must pass without a warning.
