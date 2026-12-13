# Hero

The first screen: the round logo, a small "live" badge, the title, one line of text, the e-mail form and the people line under it.

| What you can change | Where |
|---|---|
| Logo picture and name | `content.ts` → `logo` (picture in `public/brand/`) |
| Badge words | `content.ts` → `badge` |
| Title and its italic word | `content.ts` → `title` |
| The line under the title | `content.ts` → `text` |
| Form: where sign-ups go, field and button words | `content.ts` → `form` |
| Faces and the people number | `content.ts` → `proof` (photos in `public/images/hero/`) |

**Where sign-ups go:** sign up with a form service (Formspree, Basin, Getform, …), copy the address it gives you and paste it into `form.action`. Until then the button opens the visitor's e-mail app with a message to `form.fallbackEmail`.
