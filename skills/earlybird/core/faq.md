# FAQ — core rules (do not edit)

Source: `src/sections/faq/`. On the home page, after Steps and before the closing Join card.

## Structure
- Page column, padding `section-y`, centred.
- Head: `Tag`, then the title `h2` in `type-h2` with `text-gradient`, max `faq-title`, the italic word (`type-accent`) on its own line (plain wrapping on this title, not balanced). `faq-head-gap` apart; `faq-gap` below.
- Questions: a light frame (fill `card`, `rounded-card`, padding `frame-pad`). Desktop & tablet: two columns, `faq-columns` apart, each growing on its own; phone: one column. Questions `faq-rows` apart.
- A question: fill `page`, `rounded-card`; a button (padding `question`) with the question in `type-large-body` and a small dark round toggle (`toggle`, `shadow-raised-soft`, two light strokes: plus closed, minus open). The answer (`type-body`, secondary colour) grows in `question-gap` under it.
- Under the frame (`faq-contact-gap`): the contact line, `type-body-s`, the e-mail a `text-link` (`mailto:`).

## Behaviour
- One question open at a time; clicking the open one closes it. Keyboard (Tab, Enter / Space) and screen readers (`aria-expanded`) work; a closed answer can't be reached (`inert`).
- Motion: the answer grows and fades in, the plus turns to minus (`--motion-faq-duration`, `--ease-spring-faq`); none with "reduce motion". No entrance animation.

## Never
- No numbering, no icons other than the toggle, no links inside answers except plain text links. No values outside `tokens.css`.
