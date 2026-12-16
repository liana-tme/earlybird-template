# Extending EarlyBird — new pages and sections

How to build anything new (an About page, a pricing block, a new Home section…) so that it looks and behaves like EarlyBird.
Read `SKILL.md` first; `core/` rules always apply.

The person you work with is the buyer of the template. They may not be a developer. Talk to them in plain words, in their language; no jargon, no file paths unless they ask.

---

## 1. The main rule
1. **Reuse first.** Look for a ready section or detail (catalogue in `SKILL.md` and `core/components.md`) that does the job, and fill it with new content. If a ready section shows something that is only true for the template — the waitlist count, "Save 10+ hours weekly", the launch date, a founder — don't show it as the buyer's own: ask for the real value, or leave that part out (the look stays the same).
2. **If nothing fits, create a new one in the EarlyBird style.** "New" never means "different": the new piece uses only EarlyBird's values, type styles, shapes and motion (§5), so nobody can tell it was added later.
3. **Anything new is proposed before it is built** (§2). The buyer decides; you recommend.

## 2. How to work (every request)
1. **Understand** what the page or block is for and what goes on it. Ask only what you can't infer.
2. **Ask about the first screen** of a new page (§4).
3. **Propose a plan** in plain words, one short list:
   - the page from top to bottom, block by block;
   - for each block: *ready* (which one) or *new* (what it is and why nothing ready fits);
   - for every new piece — a card, a section, a motion — the **best solution** in one or two sentences; if there is a real choice, give two options and say which you recommend and why.
4. **Build only after the buyer says yes.** If they change something, update the plan first.
5. **Check, silently, before you report** (§7). Fix what you find.
6. **Report** in two or three plain sentences: what is on the page, where to change texts and pictures, anything still open. Do not mention internal checks by their technical names. When the buyer seems done, offer the launch check (`launch-check.md`).

## 3. The frame of every page
Every page has the same frame, placed once in `src/app/layout.tsx` — never leave a part out, never build your own version:
- The **cloud picture** fixed behind the top of the page (`src/sections/background`). Sections never get their own opaque full-width background, so the clouds stay visible.
- The **Footer** (`src/sections/footer`) at the bottom: a thin line and one row of small texts. A new page can be linked there (`footer/content.ts`) if the buyer wants it findable; EarlyBird has no navigation menu on purpose (one page, one goal: the sign-up). If the buyer wants a menu, propose a small one in the EarlyBird look (white pill links, `type-body-s`) and say it is new.
- A page = `src/app/<address>/page.tsx` with `metadata` (title `"<Page> — <Brand>"`, description) and one `<main>` that only puts sections in order (look at `src/app/thanks/page.tsx`).
- Add the new address to `pages` in `src/app/sitemap.ts`. A page that shouldn't show in search results (a thank-you page) gets `robots: { index: false }` in its `metadata` instead. A new form starts with `<input {...spamTrap} />` (`useStaticForm`).
- One `h1` per page. Section headings `h2`; card titles `h3` under a section heading (Steps, FAQ), `h2` where the cards have no section title above them (Features). Pick the look with the `type-*` style, not with the tag.

## 4. The first screen — always ask
The template has two kinds. Ask which one the buyer wants (show them Home for the first, Thanks or 404 for the second).
- **Sign-up:** like Home (`src/sections/hero`): logo, badge, a big title with one italic word, one line, the e-mail form and the people line. Only for a page whose goal is the waitlist.
- **Card or text:** like Thanks (one floating card with the logo on its corner) or 404 (a tag, a title, a line and a button). For pages that explain or confirm something.

## 5. Building a new section or detail
**Where it lives**
- A section: `src/sections/<name>/` with `<Name>.tsx` (layout), `content.ts` (every text, image, link) and, when it helps, `README.md`.
- A reusable detail (card, control): `src/components/<Name>/`.
- Write the rule for it at the same time: `skills/earlybird/core/<name>.md` (layout rules) and `skills/earlybird/content/<name>.md` (what the buyer changes); add both to `SKILL.md`, a detail also to `core/components.md`. Adding new files or new entries to `core/` is expected; what you never do is change or remove the existing rules there.
- Changing a ready section or detail is allowed only to make it reusable without changing how it looks (an optional part, a new variant). Say so in the report.
- The buyer's own page layout (which blocks a page shows, in which order) lives in `src/app/**/page.tsx`; `core/` keeps describing the template's sections and stays unchanged. Update the matching `content/*.md` so it describes the buyer's site.
- A block removed from every page: delete its section folder too (and its `core/` / `content/` notes from the list in `SKILL.md`), so nothing unused stays behind and the launch check stays honest.
- Text you leave for the buyer to write: mark it with **TO WRITE** (e.g. "TO WRITE: one sentence about pricing"); the launch check finds it.

**What it may use — only this**
- Values from `src/styles/tokens.css`: colours, spacing, radii, shadows, motion, breakpoints. Never a `#hex`, a `px` number or an arbitrary `[…]` class in a section or component. If a value is missing, add a **named** token to `tokens.css` (with a comment and phone / tablet / desktop values) — but only when it follows EarlyBird's scale. If it doesn't, ask the buyer (§8).
- Type styles `type-*` only (list in `tokens.css`). Never a new font or font size outside them. The italic serif word (`type-accent`) is one or two words at the end of a heading — never a whole heading, never body text.
- Every link must lead somewhere real — never `#`.
- Ready details: `Logo`, `Badge`, `Tag`, `Button`, `IconBadge`, `SocialButton`, `WaitlistForm`, `SocialProof`, `Appear` (full list in `core/components.md`). The ready `Faq`, `Steps`, `Join` and `Mission` sections can be reused with new content.

**Looks — what makes it EarlyBird**
- Light grey page (`bg-page`), dark text (`text-primary`), `text-secondary` for quieter text. No colour accent: black is the strong colour; green only for the "live" dot, red only for form errors.
- One centred column (`max-w-page`, `px-page-x`); sections after the first screen have `section-y` top and bottom.
- A section starts with a `Tag` (one or two words), then a heading (`type-h2`, `text-gradient`) with one italic word at the end, centred.
- Cards: the light frame (`bg-card`, `rounded-card`, `p-frame-pad`) around an inner panel (`bg-page`, `rounded-panel`) — or small cards on `bg-card`. Soft, never outlined; no heavy shadows.
- Dark details are raised, never flat: black with `shadow-raised` (logo, buttons, round icons), hover `shadow-raised-hover`. Buttons are dark pills; never outlined or coloured buttons.
- Icons: thin Phosphor line icons (Regular), always in a dark round `IconBadge`, never coloured or filled.
- Photos: only the buyer's own. Faces are small round photos (`shadow-photo`). Until they arrive, make a "Your photo" placeholder of the size the layout needs: `npm run launch-check -- --new-placeholder public/images/<folder>/<name>.jpg <width>x<height>` (it is labelled with its size, and the launch check lists it until the buyer's photo replaces it). Never stock, AI or internet images.
- Layout per width: desktop (≥ 1200), tablet (≥ 810), phone. Decide all three before coding; phone is one column.

**Motion**
- EarlyBird is calm: the first screen appears once on load (`Appear`), the people number counts up, FAQ answers open softly, buttons roll their label on hover. Sections further down don't animate in.
- A new motion is allowed only when the buyer agreed to it in the plan, and it must feel like EarlyBird: the springs and durations from `tokens.css` (`--ease-*`, `--motion-*`), soft and short, never flashy; loops (like the step pictures) only while on screen. Respect reduced motion. Add its values as tokens.

**Forms and other inputs**
- The site is static: a form can't send anything by itself. The ready `WaitlistForm` (with `useStaticForm`) posts to a form service the buyer signs up for — they give you only the public form address, never a password — or, without one, opens the visitor's e-mail app. Never fake a "sent" message. The waitlist asks for the e-mail only.
- A longer form (contact: name, e-mail, message) reuses `useStaticForm` and the same field look (frosted `bg-glass` pill, `shadow-glass`, `type-field`, height `field`). The glass needs something behind it: below the first screen (no clouds there), put the form inside the framed card (the light frame around an inner panel, like the closing Join card), never straight on the plain page; the message box is a `textarea` with a new named height token and the `rounded-card` corners. After sending: stay on the page and show the "sent" state on the button (the Thanks page is written for the waitlist — use it only if the buyer rewrites it, or add a page of its own). Its button reuses the waitlist button's styles (`WaitlistForm.module.css`) instead of copying them.

**Code**
- Static site: no login, database, payments or tracking.
- This Next.js version differs from older ones: read `node_modules/next/dist/docs/` before using an API you are not sure about.
- Ask before adding any new package, and explain why in one sentence.
- Never ask for passwords, keys or tokens in chat. The buyer signs in to services (hosting, form service, domain) in their own browser; you only need public values.

## 6. The buyer's colours and font
Change values only in `src/styles/tokens.css`, never the sections. One change there repaints the whole site.

**Colours** (top of `tokens.css`, "Colors"):
| Variable | What it paints |
|---|---|
| `--color-page`, `--color-card`, `--color-paper` | page and inner panels, the lighter frames, the small white pictures — keep them light; the layout is designed for a light site |
| `--color-text-primary`, `--color-text-secondary` | headings and key text, quieter text (the title fade goes from one to the other) |
| `--color-black`, `--color-white` | dark fills (logo, buttons, icons) and the light text on them |
| `--color-soft`, `--color-line` | tags, badges, soft fills and thin lines |
| `--color-glass`, `--color-glass-strong` | the frosted e-mail field |
| `--color-live`, `--color-error` | the live dot and form errors only |

- EarlyBird has no accent colour on purpose. If the buyer wants their brand colour, propose one place first (e.g. the dark buttons and icons: `--color-black`) and say which variables change.
- **Check contrast** before saving: normal text at least **4.5 : 1** against its background, large headings, icons and buttons at least **3 : 1**. If a brand colour fails, propose a lighter/darker shade of it and explain why.
- The cloud picture behind the page is light grey; with a new page colour it may need the buyer's own background picture (`content/background.md`).

**Font**
- Only fonts with an open licence (SIL OFL or similar — e.g. most Google Fonts) or a font the buyer has a web licence for. Ask if unsure.
- Self-hosted, never loaded from Google at runtime: put the font file (`.woff2` or `.ttf`) and its licence (`OFL.txt`) in `src/fonts/<font>/`, list it in `src/fonts/README.md` and `LICENSE.md` (Fonts), connect it in `src/app/layout.tsx` (`localFont`, same `variable` name or update `--font-*` in `tokens.css`).
- Body text → Inter Display's place; headings → DM Sans's place (its optical size setting is for DM Sans only — remove it with another font); the italic word → DM Serif Text's place. Keep the `type-*` sizes; only adjust a size or line height in its `@utility` if the new font looks clearly larger/smaller.
- A new font changes line lengths: re-check every page at 1440 / 810 / 390 for overflow and lone words (§7).

## 7. Checks — always, without being asked
Before every report:
- Look at the page at **1440, 810 and 390 px** wide. Nothing overflows sideways, nothing overlaps, spacing matches the rest of the site.
- **No lone word on the last line** of any heading, card text or paragraph, at all three widths. Headings balance and paragraphs wrap "pretty" by themselves (`globals.css`); add `text-balance` to short centred lines and card texts.
- No values outside `tokens.css` in the new files; texts only in `content.ts`.
- Type check passes (`npx next typegen && npx tsc --noEmit`); the page opens without errors.
Never ask the buyer to do these checks, and never list them by technical name — say "checked on phone, tablet and desktop".

## 8. Stop and ask the buyer when
- a colour, size or effect is needed that is not in `tokens.css` and does not follow the scale;
- the request would break the EarlyBird look (a dark theme, several bright colours, outlined or coloured buttons, busy animation) — explain the trade-off and propose an EarlyBird-style alternative;
- legal texts are needed (privacy policy, terms) — build them only as a **sample**, marked as such, and say a lawyer must review them;
- the request needs login, payments, a database or another service;
- the request goes beyond the license (`LICENSE.md`) — e.g. packaging it as a template, theme or kit to share or sell. Say kindly what the license allows and point to it; don't do it.

## 9. Never
- Change or remove existing rules in `skills/earlybird/core/` (adding new ones is fine), or change the existing EarlyBird sections' design on your own.
- Write values straight into sections or components.
- Copy another website's design, logos or texts.
- Remove `LICENSE.md`, the Luna UI notice or the font licences (`src/fonts/*/OFL.txt`). The footer credit "Created by Luna UI" may be removed if the buyer wants (`LICENSE.md`).
- Ship legal text as final.
- Invent facts for the buyer (numbers, people, dates, customers). Short connecting lines you write yourself are fine — list them in the report so the buyer can change them.

## Example: an About page (`/about`)
Plan you would show the buyer:
1. First screen — *asked*: card or text. `Tag` "About", a title with one italic word, one line.
2. Story — ready: the `Mission` card with the buyer's story; the facts and the founder are optional parts (make them optional without changing the look, and say so).
3. Team — *new*: a `TeamCard` (round photo `avatar-lg`-sized as a new named token, `shadow-photo`, name `type-body-bold`, role `type-body-s`) on `bg-card`, `rounded-card`; three columns on desktop, two on tablet and phone (small cards read well two by two; one column only if names are long). Photos: placeholders until the buyer's arrive; never invent names.
4. Contact — *new*: the contact form (§5 Forms) inside the framed card, `Tag` and title above it.
5. Footer — frame; offer an "About" link in the footer row.

## Example: a pricing page (`/pricing`)
Plan you would show the buyer:
1. First screen — *asked*: card or text. `Tag` "Pricing", title "Simple Plans for *Everyone*", one line. (Ready pattern, like 404.)
2. Plans — *new*: a `PlanCard` (name, price, three lines, a `Button` to the buyer's checkout page) in a three / one column row; the light frame around an inner panel, like the Mission card, with a round `IconBadge` on the top edge. Recommended over plain cards because it matches the rest of the site.
3. Questions — ready: the `Faq` section with the buyer's pricing questions. Then the footer (frame).
