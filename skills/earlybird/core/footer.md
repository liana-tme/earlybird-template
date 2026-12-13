# Footer — core rules (do not edit)

Source: `src/sections/footer/`. On every page, last, inside the page wrapper in `src/app/layout.tsx`.

## Structure
- `footer`: width `footer` (desktop 800px, tablet 720px, phone full width), centred; a thin line along its top drawn inside (`shadow-line-top`, takes no space); padding `footer-y` top and bottom.
- Texts: `type-body-s` (secondary colour), centred in their place. Desktop & tablet: one row, spread from edge to edge (space between). Phone: two per row, gap `footer-gap`, padding `footer-x` at the sides; an odd last text takes the whole row.
- Links at the end of a text: `text-link`, open in a new tab.

## Never
- No logo, columns, newsletter form or social icons here. Two or three texts only. No entrance animations. No values outside `tokens.css`.
