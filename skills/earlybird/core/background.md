# Background — core rules (do not edit)

Source: `src/sections/background/`. On every page, mounted once in `src/app/layout.tsx`, before the page wrapper.

## Structure
- One picture in a `figure`, fixed to the top of the window (`fixed inset-x-0 top-0 z-0`), full window width, height `background` (700px on every screen), cropped from the centre (`object-cover`). `pointer-events-none`.
- It never scrolls: the page scrolls over it. It loads first (`priority`), `sizes="100vw"`.

## Never
- No second background picture, no animation, no parallax. Don't move it inside a section or a page.
