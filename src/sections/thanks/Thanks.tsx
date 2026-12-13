/*
 * Thank-you page: one card in the middle of the screen (at least one screen tall), in the page column.
 * Card: the light frame (max `frame`, fill `card`, rounded-card, padding frame-pad) around the inner panel (fill `page`,
 * rounded-panel, padding thanks-pad), everything centred, thanks-gap apart: Tag; the title (h1, type-h1, text-gradient,
 * max thanks-title, the last words in type-accent on their own line: plain wrapping, not balanced) and the line under it (type-body, text-secondary, max thanks-text),
 * thanks-text-gap apart; the social buttons (social-gap apart). The round Logo sits on the panel's top right corner
 * (logo-overlap above it, logo-inset from the right).
 * Motion: the card rises into place (no fade; desktop & tablet) and then floats up and back for good; the logo,
 * title, line and buttons appear one after another (Appear). Reduce motion: everything still.
 */
import { Appear } from "@/components/Appear/Appear";
import { Logo } from "@/components/Logo/Logo";
import { SocialButton } from "@/components/SocialButton/SocialButton";
import { Tag } from "@/components/Tag/Tag";
import type { ThanksContent } from "./content";
import styles from "./Thanks.module.css";

export function Thanks({ content }: { content: ThanksContent }) {
  return (
    <section className="mx-auto flex min-h-screen w-full max-w-page items-center justify-center px-page-x">
      <div className={`${styles.rise} w-full max-w-frame`}>
        <div className={`${styles.float} rounded-card bg-card p-frame-pad`}>
          <div className="relative flex flex-col items-center gap-thanks-gap rounded-panel bg-page p-thanks-pad text-center">
            <Appear delay="--motion-delay-logo" className="absolute top-logo-overlap right-logo-inset z-1">
              <Logo content={content.logo} />
            </Appear>
            <Tag label={content.tag} />
            <div className="flex flex-col items-center gap-thanks-text-gap">
              <Appear delay="--motion-delay-thanks-title">
                <h1 className="max-w-thanks-title type-h1 text-wrap">
                  <span className="inline-block text-gradient">
                    {content.title.text} <span className="type-accent">{content.title.accent}</span>
                  </span>
                </h1>
              </Appear>
              <Appear delay="--motion-delay-thanks-text">
                <p className="max-w-thanks-text type-body text-text-secondary">{content.text}</p>
              </Appear>
            </div>
            <Appear delay="--motion-delay-thanks-links">
              <ul className="flex items-center gap-social-gap">
                {content.socials.map((link) => (
                  <li key={link.label}>
                    <SocialButton link={link} />
                  </li>
                ))}
              </ul>
            </Appear>
          </div>
        </div>
      </div>
    </section>
  );
}
