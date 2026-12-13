/*
 * FAQ content: everything the owner can change.
 * Layout, spacing, colours and motion live in Faq.tsx, Faq.module.css and tokens.css.
 */
export type FaqContent = {
  /** The small pill above the title. */
  tag: string;
  /** The title, in two parts: plain words, then one or two words in italic serif at the end. */
  title: { text: string; accent: string };
  /** Questions in reading order: the first half fills the left column, the rest the right (phones: one column). An even number, 4–8. */
  items: { question: string; answer: string }[];
  /** The line under the questions: words, then an e-mail address (opens the visitor's e-mail app). */
  contact: { text: string; email: string };
};

export const faqContent: FaqContent = {
  tag: "FAQ",
  title: { text: "Frequently Asked", accent: "Questions" },
  items: [
    {
      question: "What’s included in the beta?",
      answer: "You’ll get access to the full platform, upcoming features, and priority support during the beta phase.",
    },
    {
      question: "Do I need tech skills to use it?",
      answer: "No. EarlyBird is designed for SaaS and AI teams of all sizes — simple, intuitive, and ready to go.",
    },
    {
      question: "When is the official launch?",
      // Sample date: put your own launch date.
      answer: "We’re aiming to launch in March 2027. Early access users will be the first to know.",
    },
    {
      question: "Can I cancel anytime?",
      answer: "Yes, you can leave the beta program or unsubscribe from updates at any time.",
    },
    {
      question: "How much does it cost?",
      answer: "The beta is free. Paid plans will be announced when we officially launch.",
    },
    {
      question: "How secure is my data?",
      answer:
        "We take security seriously. All data is encrypted, stored safely, and never shared with third parties. Your privacy and trust are our top priority.",
    },
  ],
  // Placeholder: put your own email address here.
  contact: { text: "Contact us:", email: "hello@earlybird.ai" },
};
