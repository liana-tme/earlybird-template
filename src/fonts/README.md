# Fonts

All fonts are free and open source under the **SIL Open Font License 1.1 (OFL)**.
Each folder holds the font files and their license (`OFL.txt`). The fonts keep their own
licenses; the Luna UI template license does not change them.

| Font | Used for | File | Source |
|---|---|---|---|
| Inter Display | body text, labels, forms | `inter-display/InterDisplay-Regular.woff2`, `-Medium`, `-SemiBold` (400, 500, 600) | [rsms/inter](https://github.com/rsms/inter) 4.1, unmodified |
| DM Sans | headings | `dm-sans/DMSans-Variable.ttf` (variable, weights 100–1000, optical sizes) | [google/fonts](https://github.com/google/fonts/tree/main/ofl/dmsans), unmodified |
| DM Serif Text | the italic accent word in headings | `dm-serif-text/DMSerifText-Italic.ttf` | [google/fonts](https://github.com/google/fonts/tree/main/ofl/dmseriftext), unmodified |

Fonts are connected in `src/app/layout.tsx` and mapped to `font-sans`, `font-heading` and `font-serif` in `src/styles/tokens.css`.
