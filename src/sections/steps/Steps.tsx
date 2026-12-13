/*
 * Steps ("what's next"): tag, title and three step cards, centred in the page column; section padding `section-y`.
 * Head: Tag, then the title (h2, type-h2, text-gradient, max steps-title, the last word in type-accent),
 * steps-head-gap apart; steps-gap below it the steps. Steps: a light frame (fill `card`, rounded-card, padding
 * frame-pad) with three cards in a row (steps-columns apart; phone: one under another). A card: fill `page`,
 * rounded-card, padding step-pad: a small moving picture of an interface (step-art tall, fill `card`,
 * rounded-panel; see scenes/), then the texts (padding step-text, left-aligned, step-text-gap apart): the number
 * (type-body-s, text-secondary), the title (h3, type-h4) and one line (type-body-s).
 * Motion: only inside the pictures, while they are on screen; none with reduce motion.
 */
import type { ReactNode } from "react";
import { Tag } from "@/components/Tag/Tag";
import type { Step, StepsContent } from "./content";
import { InviteScene } from "./scenes/InviteScene";
import { JoinScene } from "./scenes/JoinScene";
import { LaunchScene } from "./scenes/LaunchScene";

export function Steps({ content }: { content: StepsContent }) {
  const steps: [Step, ReactNode][] = [
    [content.join, <JoinScene key="join" content={content.join} />],
    [content.invite, <InviteScene key="invite" content={content.invite} />],
    [content.launch, <LaunchScene key="launch" content={content.launch} />],
  ];

  return (
    <section className="mx-auto flex w-full max-w-page flex-col items-center gap-steps-gap px-page-x py-section-y text-center">
      <div className="flex flex-col items-center gap-steps-head-gap">
        <Tag label={content.tag} />
        <h2 className="max-w-steps-title type-h2">
          <span className="inline-block text-gradient">
            {content.title.text} <span className="type-accent">{content.title.accent}</span>
          </span>
        </h2>
      </div>
      <ol className="flex w-full flex-col gap-steps-columns rounded-card bg-card p-frame-pad text-left md:flex-row">
        {steps.map(([step, scene], i) => (
          <li key={step.title} className="flex min-w-0 flex-1 flex-col rounded-card bg-page p-step-pad">
            <div className="h-step-art overflow-hidden rounded-panel bg-card">{scene}</div>
            <div className="flex flex-col gap-step-text-gap p-step-text">
              <span className="type-body-s text-text-secondary" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="type-h4">{step.title}</h3>
              <p className="type-body-s">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
