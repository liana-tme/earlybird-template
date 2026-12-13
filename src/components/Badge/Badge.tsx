import styles from "./Badge.module.css";

/*
 * Badge: a small pill (fill white, type-body-s-bold in text-secondary, like the tags) with a live dot before the words.
 * The dot is green (--color-live); a pale ring grows around it and fades, over and over (--motion-pulse).
 */
export function Badge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-badge-gap rounded-full bg-white px-badge-x py-badge-y type-body-s-bold text-text-secondary">
      <span className="relative size-pulse shrink-0 overflow-hidden" aria-hidden="true">
        <span className={`${styles.ring} absolute inset-0 m-auto rounded-full bg-live`} />
        <span className="absolute inset-0 m-auto size-pulse-dot rounded-full bg-live" />
      </span>
      {label}
    </span>
  );
}
