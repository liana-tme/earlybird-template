/*
 * Footer content: everything the owner can change.
 * Layout, spacing and colours live in Footer.tsx and tokens.css.
 */
export type FooterItem = {
  /** Plain words before the link (or the whole line, without a link). */
  text?: string;
  /** A link at the end of the line; it opens in a new tab. */
  link?: { label: string; href: string };
};

export type FooterContent = {
  /** Short lines in one row, spread across the footer (phone: two per row; an odd last one takes the whole row). Two or three. */
  items: FooterItem[];
};

export const footerContent: FooterContent = {
  items: [
    // Sample: put your own product name here.
    { text: "© 2026 EarlyBird" },
    { text: "Created by ", link: { label: "Luna UI", href: "https://lunaui.co" } },
  ],
};
