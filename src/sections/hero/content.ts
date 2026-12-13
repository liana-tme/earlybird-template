/*
 * Hero content: everything the owner can change.
 * Layout, spacing, colours and motion live in Hero.tsx, the components it uses and tokens.css.
 */
import type { LogoContent } from "@/components/Logo/Logo";
import type { SocialProofContent } from "@/components/SocialProof/SocialProof";
import type { WaitlistFormContent } from "@/components/WaitlistForm/WaitlistForm";

export type HeroContent = {
  /** The round brand mark at the top. */
  logo: LogoContent;
  /** The small pill with the live dot: two to four words. */
  badge: string;
  /** The title, in two parts: plain words, then one or two words in italic serif at the end. */
  title: { text: string; accent: string };
  /** One sentence under the title, about 10–16 words. */
  text: string;
  /** The e-mail form. */
  form: WaitlistFormContent;
  /** Faces and "Join 8,258+ ..." under the form. */
  proof: SocialProofContent;
};

export const heroContent: HeroContent = {
  logo: { src: "/brand/logo.svg", alt: "EarlyBird" },
  badge: "Beta goes live soon",
  title: { text: "Early Access to Future of AI", accent: "Growth" },
  text: "Automate tasks, unlock insights, and scale your team’s productivity — all in one place",
  form: {
    // Paste the address from your form service here (for example https://formspree.io/f/abcdwxyz).
    action: "",
    // Placeholder: put your own email address here.
    fallbackEmail: "hello@earlybird.ai",
    subject: "New waitlist sign-up",
    field: { name: "email", placeholder: "Your Email", label: "Your email address" },
    button: { idle: "Join Waitlist", loading: "Sending", success: "Joined!", prepared: "Check your email app", error: "Try Again" },
    successHref: "/thanks",
  },
  proof: {
    faces: [
      { src: "/images/hero/avatar-1.jpg", alt: "Founder who joined the waitlist", position: "48.7% 25.5%" },
      { src: "/images/hero/avatar-2.jpg", alt: "Founder who joined the waitlist" },
      { src: "/images/hero/avatar-3.jpg", alt: "Founder who joined the waitlist" },
    ],
    prefix: "Join",
    // Sample numbers: use your real count.
    from: 8258,
    to: 8458,
    suffix: "SaaS & AI founders",
  },
};
