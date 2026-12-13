/*
 * Mission content: everything the owner can change.
 * Layout, spacing, colours and motion live in Mission.tsx and tokens.css.
 */
export type MissionContent = {
  /** The line icon in the dark circle over the card's corner (SVG in public/icons/). */
  icon: string;
  /** The small pill above the title: one or two words. */
  tag: string;
  /** Four to eight words. Write a hyphen inside a word as "‑" so the word never breaks at it. */
  title: string;
  /** One or two short paragraphs. */
  paragraphs: string[];
  /** Two to four short facts: a label and its value. */
  facts: { label: string; value: string }[];
  /** The person behind the product: a square photo (from 76 px), name and role. */
  person: { photo: { src: string; alt: string }; name: string; role: string };
};

export const missionContent: MissionContent = {
  icon: "/icons/brain.svg",
  tag: "Mission",
  title: "The New Era of AI‑Powered SaaS",
  paragraphs: [
    "Our platform puts AI at the center of your workflow — helping teams automate repetitive tasks, generate instant insights, and collaborate smarter.",
    "With faster decisions and seamless integration, you scale your SaaS product without limits.",
  ],
  facts: [
    // Sample date: put your own launch date.
    { label: "Launch Date:", value: "March 2027" },
    { label: "Key Benefit:", value: "Save 10+ hours weekly" },
    { label: "Built For:", value: "SaaS & AI founders" },
  ],
  person: {
    photo: { src: "/images/mission/founder.jpg", alt: "Portrait of Daniel Hayes, founder of EarlyBird" },
    name: "Daniel Hayes",
    role: "Founder of EarlyBird",
  },
};
