# Hero — core rules (do not edit)

Source: `src/sections/hero/`. First on the home page.

## Structure
- Centred column (`max-w-page`, `px-page-x`), everything centred; padding `hero-top` at the top (the feature cards follow right under it); `hero-gap` between groups.
- From the top: `Logo` (above the rest, `z-1`); then the badge, the title and one line, `hero-text-gap` apart; the form; the people line.
- Title: `h1`, `type-h1`, max `hero-title` (desktop 450px, tablet 400px, phone full width), the colour fading from primary to secondary left to right (clipped to the letters); the last word or two in `type-accent`.
- Line under it: `type-body`, secondary colour, max `hero-text`.
- Form: `WaitlistForm`, max `form`. People line: `SocialProof`.

## Motion
- Each part appears on load, one after another (`Appear`, `--motion-delay-logo` … `--motion-delay-proof`). The badge dot pulses. Nothing else moves.

## Never
- No navigation bar, second button, image or video in the hero. One `h1` per page. No values outside `tokens.css`.
