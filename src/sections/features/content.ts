/*
 * Features content: everything the owner can change.
 * Layout, spacing, colours and motion live in Features.tsx and tokens.css.
 */
export type FeatureCard = {
  /** A line icon (SVG) in public/icons/, see the README there. */
  icon: string;
  /** Two or three words. */
  title: string;
  /** Four to six words; it wraps onto two short lines. */
  text: string;
};

export type FeaturesContent = {
  /** Exactly three cards. */
  cards: FeatureCard[];
};

export const featuresContent: FeaturesContent = {
  cards: [
    { icon: "/icons/brain.svg", title: "Smart Automation", text: "Automate everyday work fast" },
    { icon: "/icons/fire.svg", title: "AI Insights", text: "Unlock data-driven sharp clarity" },
    { icon: "/icons/users.svg", title: "Team Collaboration", text: "Boost smart workflows with AI" },
  ],
};
