# Steps ("what's next") — core rules (do not edit)

Source: `src/sections/steps/` (pictures in `scenes/`, the on-screen hook in `src/lib/live.ts`). On the home page between Mission and the FAQ.

## Structure
- Page column, padding `section-y`, centred.
- Head: `Tag`, then the title (`h2`, `type-h2`, `text-gradient`, max `steps-title`, the last word in `type-accent`), `steps-head-gap` apart; `steps-gap` below.
- Steps: a light frame (fill `card`, `rounded-card`, padding `frame-pad`) holding three cards in a row, `steps-columns` apart (phone: one under another). An ordered list.
- A card: fill `page`, `rounded-card`, padding `step-pad`: a small picture of an interface (`step-art` tall, fill `card`, `rounded-panel`), then the texts (padding `step-text`, left-aligned, `step-text-gap` apart): the number (01–03, `type-body-s`, secondary colour), the title (`h3`, `type-h4`) and one line (`type-body-s`).

## The pictures
- Built from the site's own pieces: `paper` surfaces with `shadow-glass`, dark elements with `shadow-raised`, faces with `shadow-photo`, `type-xs` / `type-mini` text. Hidden from screen readers (the texts say it all).
  - 01 `JoinScene`: a small e-mail field; an address types itself with a blinking cursor, the dark button (as wide as its longer label) rolls to a tick and "Joined", blurred on the way like the big buttons; "+1 today" appears by the faces.
  - 02 `InviteScene`: the top of a light phone; a status bar (time, dark pill, signal and battery); a notification (logo, app, "now", message, a second one peeking out under it) drops into place under the status bar (a little from above, growing slightly), stays and lifts away — never leaving the screen.
  - 03 `LaunchScene`: a calendar card drawn from the launch date (three weeks, Monday first); the launch day is a dark circle (no shadow) with a soft pulse.
- Motion runs only while the picture is on screen (`useLive`); timings `--motion-type-*`, `--motion-invite`, `--motion-launch-pulse`. Off screen and with reduce motion: the finished state, still.

## Never
- Always exactly three steps. No links or buttons in the cards (the pictures only look like interface). No values outside `tokens.css`.
