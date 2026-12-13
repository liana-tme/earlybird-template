# Mission — core rules (do not edit)

Source: `src/sections/mission/`. On the home page, after the features.

## Structure
- Page column, padding `section-y`. One framed card, centred, max `frame`.
- Frame: fill `card`, `rounded-card`, padding `frame-pad`. Inside: a panel, fill `page`, `rounded-panel`, padding `panel` (desktop & tablet 42px, phone 32px), everything left-aligned, `panel-gap` between the groups:
  1. `Tag`;
  2. texts, `text-gap` apart: title `h2` in `type-h3`; paragraphs `type-body`, secondary colour (`paragraph` apart); facts — label `type-body-bold`, value `type-body` secondary, `fact-gap` apart, lines `facts-gap` apart;
  3. the person: round photo `person` (`shadow-photo-soft`), name `type-body-s-bold`, role `type-xs`, `person-gap` apart.
- A large round dark icon (`IconBadge` `lg`) over the panel's top right corner (`icon-overlap`, `icon-inset`), on every screen size.

## Motion
- None.

## Never
- No second card, buttons or links. No values outside `tokens.css`.
