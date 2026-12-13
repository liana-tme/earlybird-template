/*
 * 404: shown for any address that does not exist. At least one screen tall, everything centred, in the page column.
 * Column, error-gap between the texts and the button: Tag; then (error-head-gap) the title (h1, type-h1, max error-title)
 * and (error-text-gap) one line (type-large-body, text-secondary, max error-text); then the Button home.
 * Motion: the title's letters come in one after another, each from a blur and a little below
 * (--motion-letter-*, --ease-spring-letter). Reduce motion: shown at once.
 */
import { Button } from "@/components/Button/Button";
import { Tag } from "@/components/Tag/Tag";
import type { NotFoundContent } from "./content";
import styles from "./NotFound.module.css";

export function NotFound({ content }: { content: NotFoundContent }) {
  // Letters are numbered across the whole title, so each one starts a step after the one before.
  let index = 0;
  const words = content.title.split(" ").map((word) => [...word].map((letter) => ({ letter, i: index++ })));

  return (
    <section className="mx-auto flex min-h-screen w-full max-w-page flex-col items-center justify-center gap-error-gap px-page-x text-center">
      <div className="flex flex-col items-center gap-error-head-gap">
        <Tag label={content.tag} />
        <div className="flex flex-col items-center gap-error-text-gap">
          <h1 className="w-full max-w-error-title type-h1" aria-label={content.title}>
            {words.map((word, w) => (
              <span key={w} aria-hidden="true">
                {w > 0 && " "}
                <span className="inline-block whitespace-nowrap">
                  {word.map(({ letter, i }) => (
                    <span key={i} className={`${styles.letter} inline-block`} style={{ "--i": i } as React.CSSProperties}>
                      {letter}
                    </span>
                  ))}
                </span>
              </span>
            ))}
          </h1>
          <p className="max-w-error-text type-large-body text-text-secondary">{content.text}</p>
        </div>
      </div>
      <Button content={content.action} />
    </section>
  );
}
