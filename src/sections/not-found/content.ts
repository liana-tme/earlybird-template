/*
 * 404 content: everything the owner can change.
 * Layout, spacing, colours and motion live in NotFound.tsx, NotFound.module.css and tokens.css.
 */
import type { ButtonContent } from "@/components/Button/Button";

export type NotFoundContent = {
  /** Browser tab title and the line shown in link previews. */
  meta: { title: string; description: string };
  /** The small pill above the title. */
  tag: string;
  /** The title (h1): a few words; its letters come in one after another. */
  title: string;
  /** One or two short sentences under it. */
  text: string;
  /** The button back to the home page. */
  action: ButtonContent;
};

export const notFoundContent: NotFoundContent = {
  meta: {
    title: "Page Not Found — EarlyBird",
    description: "This page doesn't exist. Head back to the EarlyBird home page.",
  },
  tag: "404",
  title: "Page Not Found!",
  text: "Looks like you took a wrong turn. Don’t worry, it happens! Click below to head back on track.",
  action: { label: "Go Home", href: "/" },
};
