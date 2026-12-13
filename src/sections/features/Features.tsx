import { Appear } from "@/components/Appear/Appear";
import { IconBadge } from "@/components/IconBadge/IconBadge";
import type { FeaturesContent } from "./content";

/*
 * Features: three cards right under the hero, in the page column; padding features-top / features-bottom.
 * Desktop & tablet: one row of equal cards, features-gap apart. Phone: one under another (features-gap leaves room
 * for the icon). Card: fill `card`, radius-card, padding `card`, centred; title type-h4, text type-body-s
 * (max card-text), card-gap apart. A dark round icon (IconBadge) sits on the card's top edge (icon-overlap).
 * Motion: the row appears with the hero, last (--motion-delay-features).
 */
export function Features({ content }: { content: FeaturesContent }) {
  return (
    <section className="mx-auto w-full max-w-page px-page-x pt-features-top pb-features-bottom">
      <Appear delay="--motion-delay-features">
        <ul className="flex flex-col gap-features-gap md:grid md:grid-cols-3">
          {content.cards.map((card) => (
            <li key={card.title} className="relative">
              <IconBadge src={card.icon} className="absolute inset-x-0 top-icon-overlap z-1 mx-auto" />
              <div className="flex flex-col items-center gap-card-gap rounded-card bg-card p-card text-center">
                <h2 className="type-h4">{card.title}</h2>
                <p className="max-w-card-text type-body-s">{card.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Appear>
    </section>
  );
}
