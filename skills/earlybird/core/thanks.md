# Thank-you page — core rules (do not edit)

Source: `src/sections/thanks/`, page `src/app/thanks/` (kept out of search results). The waitlist form sends visitors here.

## Structure
- One card, centred in a screen-tall section, in the page column.
- Card: the light frame (max `frame`, fill `card`, `rounded-card`, padding `frame-pad`) around the inner panel (fill `page`, `rounded-panel`, padding `thanks-pad`: 42 / 42 / 24), centred, `thanks-gap` apart:
  1. `Tag`;
  2. the title (`h1`, `type-h1`, `text-gradient`, max `thanks-title`, the italic words in `type-accent` on their own line — plain wrapping, not balanced) and, `thanks-text-gap` under it, one line (`type-body`, secondary colour, max `thanks-text`);
  3. a row of `SocialButton`s, `social-gap` apart.
- The round `Logo` sits on the panel's top right corner (`logo-overlap` above it, `logo-inset` from the right) on every width.

## Motion
- The card rises into place (no fade; desktop & tablet), then floats up and back for good (`--motion-float`, `--ease-float`).
- Logo, title, line and buttons appear one after another (`Appear`, `--motion-delay-logo`, `--motion-delay-thanks-*`). Reduce motion: everything still.

## Never
- No form, no second card, no links other than the social buttons. No values outside `tokens.css`.
