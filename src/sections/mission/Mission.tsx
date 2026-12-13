import Image from "next/image";
import { IconBadge } from "@/components/IconBadge/IconBadge";
import { Tag } from "@/components/Tag/Tag";
import type { MissionContent } from "./content";

/*
 * Mission: one framed card in the page column, centred, max `frame`; section padding `section-y`.
 * Frame: fill `card`, radius-card, padding frame-pad. Inside it a panel: fill `page`, radius-panel, padding `panel`,
 * left-aligned, panel-gap between: the tag; the texts (text-gap apart: title h2 in type-h3, paragraphs type-body
 * in text-secondary, the facts: label type-body-bold, value type-body text-secondary); the person (round photo
 * `person`, shadow-photo-soft; name type-body-s-bold, role type-xs).
 * A large round dark icon (IconBadge lg) sits over the panel's top right corner (icon-overlap, icon-inset).
 * Motion: none.
 */
export function Mission({ content }: { content: MissionContent }) {
  return (
    <section className="mx-auto w-full max-w-page px-page-x py-section-y">
      <div className="mx-auto w-full max-w-frame rounded-card bg-card p-frame-pad">
        <div className="relative flex flex-col items-start gap-panel-gap rounded-panel bg-page p-panel">
          <IconBadge src={content.icon} size="lg" className="absolute top-icon-overlap right-icon-inset z-1" />
          <Tag label={content.tag} />
          <div className="flex w-full flex-col gap-text-gap">
            <h2 className="type-h3">{content.title}</h2>
            <div className="flex flex-col gap-paragraph">
              {content.paragraphs.map((text) => (
                <p key={text} className="type-body text-text-secondary">
                  {text}
                </p>
              ))}
            </div>
            <dl className="flex flex-col gap-facts-gap">
              {content.facts.map((fact) => (
                <div key={fact.label} className="flex gap-fact-gap">
                  <dt className="type-body-bold whitespace-nowrap">{fact.label}</dt>
                  <dd className="m-0 type-body text-text-secondary">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex items-center gap-person-gap">
            <figure className="relative m-0 size-person shrink-0 overflow-hidden rounded-full shadow-photo-soft">
              <Image src={content.person.photo.src} alt={content.person.photo.alt} fill sizes="76px" className="rounded-full object-cover" />
            </figure>
            <div>
              <p className="type-body-s-bold">{content.person.name}</p>
              <p className="type-xs">{content.person.role}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
