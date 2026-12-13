/*
 * Join: the closing waitlist card, last on the home page before the footer; section padding `section-y`, page column.
 * Card: the light frame (max `frame`, fill `card`, rounded-card, padding frame-pad) around the inner panel (fill `page`,
 * rounded-panel, padding `panel`), centred, panel-gap apart: Tag; the title (h2, type-h2, text-gradient, max
 * join-title, the last word in type-accent) and one line (type-body, text-secondary), hero-text-gap apart; the
 * e-mail form (no people line: the hero has it) and,
 * form-note under it, one small reassuring line (type-xs, text-secondary). The round Logo sits on the panel's top right corner (logo-overlap, logo-inset).
 * Motion: none (the form button behaves as in the hero).
 */
import { Logo } from "@/components/Logo/Logo";
import { Tag } from "@/components/Tag/Tag";
import { WaitlistForm } from "@/components/WaitlistForm/WaitlistForm";
import type { JoinContent } from "./content";

export function Join({ content }: { content: JoinContent }) {
  return (
    <section className="mx-auto w-full max-w-page px-page-x py-section-y">
      <div className="mx-auto w-full max-w-frame rounded-card bg-card p-frame-pad">
        <div className="relative flex flex-col items-center gap-panel-gap rounded-panel bg-page p-panel text-center">
          <div className="absolute top-logo-overlap right-logo-inset z-1">
            <Logo content={content.logo} />
          </div>
          <Tag label={content.tag} />
          <div className="flex w-full flex-col items-center gap-hero-text-gap">
            <h2 className="max-w-join-title type-h2">
              <span className="inline-block text-gradient">
                {content.title.text} <span className="type-accent">{content.title.accent}</span>
              </span>
            </h2>
            <p className="type-body text-balance text-text-secondary">{content.text}</p>
          </div>
          <div className="flex w-full flex-col items-center gap-form-note">
            <WaitlistForm content={content.form} />
            <p className="type-xs">{content.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
