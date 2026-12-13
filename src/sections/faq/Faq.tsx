"use client";

/*
 * FAQ: tag, title and the questions, centred in the page column; section padding `section-y`.
 * Head: Tag, then the title (h2, type-h2, text-gradient, max faq-title, the last word in type-accent on its own line:
 * plain wrapping, not balanced), faq-head-gap apart;
 * faq-gap below it the questions. Questions: a light frame (fill `card`, rounded-card, padding frame-pad) with two
 * columns (faq-columns apart; phone: one column), questions faq-rows apart. A question: fill `page`, rounded-card,
 * padding `question`; the question in type-large-body and a small dark round toggle (plus / minus, shadow-raised-soft)
 * on the right; the answer (type-body, text-secondary) grows in under it. One question open at a time; a second
 * click closes it. Under the frame (faq-contact-gap) the contact line: type-body-s and an e-mail text-link.
 * Motion: opening and closing only (--motion-faq-duration, --ease-spring-faq).
 */
import { useId, useState } from "react";
import { Tag } from "@/components/Tag/Tag";
import type { FaqContent } from "./content";
import styles from "./Faq.module.css";

export function Faq({ content }: { content: FaqContent }) {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();
  const half = Math.ceil(content.items.length / 2);
  const columns = [content.items.slice(0, half), content.items.slice(half)];

  return (
    <section className="mx-auto flex w-full max-w-page flex-col items-center gap-faq-gap px-page-x py-section-y text-center">
      <div className="flex flex-col items-center gap-faq-head-gap">
        <Tag label={content.tag} />
        <h2 className="max-w-faq-title type-h2 text-wrap">
          <span className="inline-block text-gradient">
            {content.title.text} <span className="type-accent">{content.title.accent}</span>
          </span>
        </h2>
      </div>

      <div className="flex w-full flex-col items-center gap-faq-contact-gap">
        <div className="flex w-full flex-col gap-faq-columns rounded-card bg-card p-frame-pad text-left md:flex-row md:items-start">
          {columns.map((column, c) => (
            <ul key={c} className="flex flex-1 flex-col gap-faq-rows">
              {column.map((item, i) => {
                const index = c * half + i;
                const isOpen = open === index;
                return (
                  <li key={item.question} className={`${styles.item} rounded-card bg-page`} data-open={isOpen}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`${id}-${index}`}
                        onClick={() => setOpen(isOpen ? null : index)}
                        className="flex w-full items-center gap-question-gap rounded-card p-question text-left"
                      >
                        <span className="flex-1 type-large-body">{item.question}</span>
                        <span
                          className="relative flex size-toggle shrink-0 items-center justify-center rounded-full bg-black shadow-raised-soft"
                          aria-hidden="true"
                        >
                          <span className={`${styles.stroke} absolute rounded-full bg-soft`} />
                          <span className={`${styles.stroke} ${styles.turn} absolute rounded-full bg-soft`} />
                        </span>
                      </button>
                    </h3>
                    <div id={`${id}-${index}`} className={styles.answer} inert={!isOpen}>
                      <div className="overflow-hidden">
                        <p className={`${styles.text} px-question pb-question type-body text-text-secondary`}>{item.answer}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
        <p className="max-w-faq-contact type-body-s">
          {content.contact.text}{" "}
          <a className="text-link" href={`mailto:${content.contact.email}`}>
            {content.contact.email}
          </a>
        </p>
      </div>
    </section>
  );
}
