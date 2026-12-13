/*
 * Steps content ("what's next"): everything the owner can change.
 * Layout, spacing, colours and motion live in Steps.tsx, scenes/ and tokens.css.
 * Each step has a small moving picture of an interface; its words are here too.
 */
import type { LogoContent } from "@/components/Logo/Logo";
import { heroContent } from "@/sections/hero/content";

export type Step = {
  /** Two to four words. */
  title: string;
  /** One line, about 8–12 words. */
  text: string;
};

export type StepsContent = {
  /** The small pill above the title. */
  tag: string;
  /** The title, in two parts: plain words, then one word in italic serif at the end. */
  title: { text: string; accent: string };
  /** 01: an e-mail address types itself into a small field and the button turns to "Joined". */
  join: Step & {
    email: string;
    button: string;
    done: string;
    /** Faces under the field (the hero's) and the little note that appears once joined. */
    faces: { src: string; alt: string; position?: string }[];
    more: string;
  };
  /** 02: a notification slides onto the top of a phone. */
  invite: Step & { logo: LogoContent; app: string; time: string; clock: string; message: string };
  /** 03: a small calendar with the launch day marked (YYYY-MM-DD; the calendar is drawn from it). */
  launch: Step & { date: string; label: string };
};

export const stepsContent: StepsContent = {
  tag: "What’s next",
  title: { text: "From Waitlist to", accent: "Launch" },
  join: {
    title: "Join the waitlist",
    text: "Leave your email — it takes ten seconds and costs nothing.",
    email: "anna@mail.co",
    button: "Join",
    done: "Joined",
    faces: heroContent.proof.faces,
    more: "+1 today",
  },
  invite: {
    title: "Get your beta invite",
    text: "Invites go out in waves, earliest sign-ups first.",
    logo: heroContent.logo,
    app: "EarlyBird",
    time: "now",
    clock: "9:41",
    message: "Your beta invite is ready.",
  },
  launch: {
    title: "Launch day",
    text: "EarlyBird goes live in March 2027. You’ll be the first in.",
    // Sample date: keep it the same as in Mission and the FAQ.
    date: "2027-03-16",
    label: "Launch",
  },
};
