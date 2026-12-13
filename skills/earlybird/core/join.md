# Join (closing waitlist card) — core rules (do not edit)

Source: `src/sections/join/`. Last on the home page, after the FAQ, before the footer.

## Structure
- Page column, padding `section-y`. One card: the light frame (max `frame`, fill `card`, `rounded-card`, padding `frame-pad`) around the inner panel (fill `page`, `rounded-panel`, padding `panel`), centred, `panel-gap` apart:
  1. `Tag`;
  2. the title (`h2`, `type-h2`, `text-gradient`, max `join-title`, the last word in `type-accent`) and one line (`type-body`, secondary colour), `hero-text-gap` apart;
  3. the `WaitlistForm` (no people line: it is in the hero, once is enough) and, `form-note` under it, one small line (`type-xs`, secondary colour).
- The round `Logo` sits on the panel's top right corner (`logo-overlap`, `logo-inset`), as on the thank-you card.
- The form is the hero's (`heroContent.form`): one form address.

## Motion
- None of its own (the form button behaves as in the hero).

## Never
- No second form setting, no second people line. No values outside `tokens.css`.
