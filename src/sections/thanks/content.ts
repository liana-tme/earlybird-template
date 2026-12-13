/*
 * Thank-you page content: everything the owner can change.
 * Layout, spacing, colours and motion live in Thanks.tsx, Thanks.module.css and tokens.css.
 * The waitlist form sends visitors here after they sign up (hero content → form → successHref).
 */
import type { LogoContent } from "@/components/Logo/Logo";
import type { SocialLink } from "@/components/SocialButton/SocialButton";

export type ThanksContent = {
  /** Browser tab title and the line shown in link previews. */
  meta: { title: string; description: string };
  /** The round logo on the card's corner. */
  logo: LogoContent;
  /** The small pill at the top of the card. */
  tag: string;
  /** The title (h1), in two parts: plain words, then one or two words in italic serif at the end. */
  title: { text: string; accent: string };
  /** One or two short sentences under the title. */
  text: string;
  /** Social buttons in a row, 1–4. Each needs an icon file in public/icons/. */
  socials: SocialLink[];
};

// Placeholders: put the links to your own profiles.
const links = {
  threads: "https://www.threads.com",
  instagram: "https://www.instagram.com",
  linkedin: "https://www.linkedin.com",
};

export const thanksContent: ThanksContent = {
  meta: {
    title: "Thanks for Joining EarlyBird",
    description: "You're on the EarlyBird waitlist. We'll let you know as soon as we launch.",
  },
  logo: { src: "/brand/logo.svg", alt: "EarlyBird" },
  tag: "Thank you",
  title: { text: "Thanks for joining", accent: "EarlyBird!" },
  text: "We’ll notify you as soon as EarlyBird launches. Follow us for sneak peeks and updates.",
  socials: [
    { label: "Threads", href: links.threads, icon: "/icons/threads.svg" },
    { label: "Instagram", href: links.instagram, icon: "/icons/instagram.svg" },
    { label: "LinkedIn", href: links.linkedin, icon: "/icons/linkedin.svg" },
  ],
};
