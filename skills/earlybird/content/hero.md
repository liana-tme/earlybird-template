# Hero — what the owner changes

File: `src/sections/hero/content.ts`.

- **Logo:** a square picture of the mark in `public/brand/` (it is cut to a circle; keep the mark in the middle) and the brand name as `alt`. The logo is a placeholder for the owner's own: replace it with theirs.
- **Badge:** two to four words (e.g. "Beta goes live soon").
- **Title:** about four to ten words in all — the plain words in `text`, then the last one or two words in `accent` (shown in italic serif at the end). If the buyer gives a title without saying which words are italic, put the last one or two words in `accent` (a natural phrase) and tell them, offering to change it. Check it wraps evenly on phone, tablet and desktop.
- **Text:** one sentence, about 10–16 words.
- **Form:**
  - `action` — the address from a form service the owner signs up for (Formspree, Basin, Getform, …). Ask the owner to paste it themselves; never ask for passwords or keys. Empty = the button opens the visitor's e-mail app with a message to `fallbackEmail` (subject `subject`).
  - `field` — the hint inside the field (`placeholder`), its name in the message (`name`) and a label for screen readers.
  - `button` — the words: normal (two words, fits the button), while sending (screen readers only), sent, e-mail app opened, failed.
  - `successHref` — the page the visitor goes to once the address is sent (`/thanks`).
- **People:** three faces (square photos from 56 px, in `public/images/hero/`; describe each in `alt`; `position` moves the photo inside the circle), the words before and after the number, and the numbers it counts from (`from`) and to (`to`). The numbers are samples: use the real count, keep it honest.
