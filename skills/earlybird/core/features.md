# Features — core rules (do not edit)

Source: `src/sections/features/`. On the home page, right under the hero (it finishes the first screen).

## Structure
- Page column (`max-w-page`, `px-page-x`); padding `features-top` / `features-bottom` (desktop & tablet 64px, phone 48px).
- Exactly three cards. Desktop & tablet: one row of equal cards, gap `features-gap` (16px). Phone: one under another, gap 42px (room for the icon).
- Card: fill `card`, `rounded-card`, padding `card`, everything centred; title `h2` in `type-h4`, text `type-body-s` with max `card-text`, `card-gap` apart. A round dark icon (`IconBadge`) on the card's top edge.

## Motion
- The row appears on load with the hero, last (`Appear`, `--motion-delay-features`). No hover effects on the cards.

## Never
- No fourth card, buttons or links inside cards, no photos. No values outside `tokens.css`.
