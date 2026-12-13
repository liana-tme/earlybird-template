/*
 * Closing waitlist card content: everything the owner can change.
 * Layout, spacing and colours live in Join.tsx and tokens.css.
 * The form is the hero's own (one form address to set).
 */
import type { LogoContent } from "@/components/Logo/Logo";
import type { WaitlistFormContent } from "@/components/WaitlistForm/WaitlistForm";
import { heroContent } from "@/sections/hero/content";

export type JoinContent = {
  /** The round logo on the card's corner. */
  logo: LogoContent;
  /** The small pill at the top of the card: two or three words. */
  tag: string;
  /** The title, in two parts: plain words, then one word in italic serif at the end. */
  title: { text: string; accent: string };
  /** One sentence under the title, about 10–16 words. */
  text: string;
  /** One small line under the form, a few words that reassure (no spam, easy to leave). */
  note: string;
  /** The e-mail form (the hero's). */
  form: WaitlistFormContent;
};

export const joinContent: JoinContent = {
  logo: heroContent.logo,
  tag: "Don’t miss it",
  title: { text: "Be the First to", accent: "Know" },
  text: "Join the waitlist for early access, launch perks and updates straight to your inbox.",
  note: "No spam. Unsubscribe anytime.",
  form: heroContent.form,
};
