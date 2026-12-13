import { Appear } from "@/components/Appear/Appear";
import { Badge } from "@/components/Badge/Badge";
import { Logo } from "@/components/Logo/Logo";
import { SocialProof } from "@/components/SocialProof/SocialProof";
import { WaitlistForm } from "@/components/WaitlistForm/WaitlistForm";
import type { HeroContent } from "./content";

/*
 * Hero: the first screen, all centred in the page column (800 / 720 / full width with page-x at the sides).
 * Padding hero-top (the feature cards follow right under it). From the top: the round logo; then, hero-gap apart: the badge, the title
 * (type-h1, max hero-title, colour fading from primary to secondary left to right, the last word in the italic
 * serif) and one line (type-body, text-secondary, max hero-text), hero-text-gap apart; the e-mail form (max form);
 * the people line.
 * Motion: each part appears when the page opens, one after another (Appear, --motion-delay-*).
 */
export function Hero({ content }: { content: HeroContent }) {
  return (
    <section className="mx-auto flex w-full max-w-page flex-col items-center gap-hero-gap px-page-x pt-hero-top text-center">
      <Appear delay="--motion-delay-logo" className="relative z-1">
        <Logo content={content.logo} />
      </Appear>
      <div className="flex w-full flex-col items-center gap-hero-gap">
        <div className="flex w-full flex-col items-center gap-hero-text-gap">
          <Appear delay="--motion-delay-badge">
            <Badge label={content.badge} />
          </Appear>
          <Appear delay="--motion-delay-title" className="w-full max-w-hero-title">
            <h1 className="type-h1">
              <span className="inline-block text-gradient">
                {content.title.text} <span className="type-accent">{content.title.accent}</span>
              </span>
            </h1>
          </Appear>
          <Appear delay="--motion-delay-text" className="w-full max-w-hero-text">
            <p className="type-body text-text-secondary">{content.text}</p>
          </Appear>
        </div>
        <Appear delay="--motion-delay-form" className="flex w-full justify-center">
          <WaitlistForm content={content.form} />
        </Appear>
        <Appear delay="--motion-delay-proof" className="flex w-full justify-center md:w-auto">
          <SocialProof content={content.proof} />
        </Appear>
      </div>
    </section>
  );
}
