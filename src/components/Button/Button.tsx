/*
 * Button: a dark pill link (bg-black, shadow-raised), padding submit-y / submit-x, label type-button-l in `soft`.
 * Hover: a stronger glow inside (shadow-raised-hover); the label rolls up and blurs away while a second copy rolls in
 * and sharpens (--motion-roll-duration, --ease-spring-roll) — the same as the waitlist form button.
 */
import Link from "next/link";
import styles from "./Button.module.css";

export type ButtonContent = { label: string; href: string };

export function Button({ content }: { content: ButtonContent }) {
  return (
    <Link
      href={content.href}
      className={`${styles.button} inline-flex items-center justify-center overflow-hidden rounded-full bg-black px-submit-x py-submit-y shadow-raised select-none`}
    >
      <span className="relative flex flex-col items-center">
        <span className={`${styles.label} type-button-l text-soft`}>{content.label}</span>
        <span className={`${styles.label} ${styles.copy} absolute type-button-l text-soft`} aria-hidden="true">
          {content.label}
        </span>
      </span>
    </Link>
  );
}
