# 404 — core rules (do not edit)

Source: `src/sections/not-found/`, page `src/app/not-found.tsx` (served with status 404, kept out of search results).

## Structure
- A screen-tall section in the page column, everything centred, `error-gap` between the texts and the button.
- `Tag`; then (`error-head-gap`) the title (`h1`, `type-h1`, primary colour, max `error-title`) and (`error-text-gap`) one line (`type-large-body`, secondary colour, max `error-text`: 450 / 450 / 300); then the `Button` home.

## Motion
- The title's letters come in one after another, each from a blur and a little below (`--motion-letter-*`, `--ease-spring-letter`); words never break apart. Screen readers hear the whole title. Reduce motion: shown at once.

## Never
- No search box, no lists of links, no pictures. No values outside `tokens.css`.
