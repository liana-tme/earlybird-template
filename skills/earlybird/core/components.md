# Shared parts — core rules (don't change existing entries; new components add theirs at the end)

Source: `src/app/layout.tsx`, `src/components/`. Reuse these; never rebuild them with plain markup.

## Page layout (all pages)
- Light grey page (`bg-page` on the body). Every page is wrapped in `layout.tsx`: the background picture first, then one `relative` wrapper with the page and the footer, so all content scrolls over the picture. Never give a section its own opaque full-width background: the clouds must stay visible behind the top of the page.
- Desktop layout from 1200px, tablet from 810px, phone below (`lg`, `md`).

## Text wrapping (all sections)
- No orphan words (a single word alone on the last line), on any screen. Headings wrap evenly (`text-wrap: balance`, set globally), paragraphs use `text-wrap: pretty`; labels that must stay on one line get `whitespace-nowrap`. Check phone, tablet and desktop after each change.

## Type
- Text styles are the `type-*` classes (Heading 1–4, Large Body, Body, Body Bold, Body S, Body S Bold, Extra Small). Headings are DM Sans at its 14pt optical size (set in the styles; never remove it — large text would change width and wrapping). The italic serif word inside a heading is a `<span className="type-accent">`, one word or two at the end of the heading, never a whole heading.

## Smooth scrolling (`SmoothScroll/`)
- Mounted once in `layout.tsx`. Mouse wheel only, touch stays native, off for "reduce motion". Links to a place on the same page glide there. Strength: `--motion-scroll-lerp`. Never add `scroll-behavior: smooth` in CSS (the page would freeze).

## Text links
- Links inside text use `text-link`: dark, grey and underlined on hover.

## Page column
- Sections sit in one centred column: `max-w-page` (desktop 800px, tablet 720px, phone full width) with `px-page-x` (phone 20px), the same width as the footer.

## Appear on load (`Appear/`)
- Parts of the first screen appear once when the page opens: fade in, rise from below and grow a little, on a soft spring (`--motion-appear-*`, `--ease-spring-appear`); phones fade only; "reduce motion" shows them at once. One after another via a `--motion-delay-*` token. Pure CSS — never reveal on scroll with it, and add no other entrance effects.

## Raised dark elements (`shadow-raised`)
- The logo, the form button and dark round icons are black with `shadow-raised` (a soft white glow inside and a long layered shadow). Hover on buttons: `shadow-raised-hover`. Round photos (faces) use `shadow-photo`. Never a flat dark circle and never a hard, single-layer shadow.

## Logo (`Logo/`)
- The round brand mark, `logo` size, cut to a circle, `shadow-raised`. A square picture in `public/brand/`.

## Badge (`Badge/`)
- A white pill (`bg-white`, padding `badge-y` / `badge-x`, `type-body-s-bold` in the secondary colour, like the tags) with a green live dot whose pale ring grows and fades on a loop (`--motion-pulse`). One per page, at the top of the first screen. Two to four words.

## Waitlist form (`WaitlistForm/`)
- One pill e-mail field (`field` tall) of frosted glass over the clouds (`bg-glass` fill, `glass` blur, `shadow-glass`: bright top edge, soft low shadow, never an outline) with the dark round button inside it on the right. Hover: fill `glass-strong`; typing: also a soft halo (`shadow-glass-focus`). Keep the clouds behind it: on a plain background the glass loses its look. Button hover: stronger glow; the label rolls up past the top edge and blurs away while a copy rolls in from below and sharpens; the button clips both (soft, `--motion-roll-duration`, `--ease-spring-roll`, `submit-roll`). States: sending (turning ring), sent (then the thank-you page), e-mail app opened, failed (red; typing again resets it). Sending: the owner's form service address, or the visitor's e-mail app when it is empty (`useStaticForm`). Never ask for more than the e-mail; never add a second button.

## People line (`SocialProof/`)
- Three overlapping round faces (`avatar`, `shadow-photo`) and "Join N+ …" in `type-body`; the number counts up once in view (`--motion-count`). On phones it may wrap onto two centred lines. Directly under the form only.

## Round dark icon (`IconBadge/`)
- A black circle, `shadow-raised`, with a thin light line icon (colour `soft`) from `public/icons/` (Phosphor, Regular weight, MIT). Two sizes: `md` (`icon` / `icon-glyph`, feature cards, centred on the top edge) and `lg` (`icon-lg` / `icon-glyph-lg`, over a panel's top right corner). It always overlaps an edge by `icon-overlap`. Never a coloured or filled icon, never an icon without its circle.

## Tag (`Tag/`)
- A small white pill (`bg-white`, padding `tag-y` / `tag-x`) with one or two words in `type-body-s`, secondary colour. It names a section, above its title. One per section.

## Section spacing
- Sections after the first screen: page column with padding `section-y` top and bottom (desktop & tablet 64px, phone 48px).

## Title colour (`text-gradient`)
- Hero and section titles fade from primary to secondary, left to right (`text-gradient` on a span inside the heading). Body text never uses it.

## Button
- A dark pill link (`bg-black`, `shadow-raised`, padding `submit-y` / `submit-x`), label `type-button-l` (16) in `soft` — the waitlist form button's look, a size up because it stands alone. Hover: a stronger glow (`shadow-raised-hover`); the label rolls up and blurs away while a copy rolls in and sharpens, as in the form. One per screen.

## Social button
- A small dark square (`social`, `rounded-social`, `bg-black`, `shadow-raised-soft`) with a light line icon (`social-icon`, Phosphor Regular, from `public/icons/`, used as a stencil). Opens in a new tab, has the network's name for screen readers. Hover: `shadow-raised-hover`.
