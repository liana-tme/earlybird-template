import type { ReactNode } from "react";
import styles from "./Appear.module.css";

/*
 * Appear: shows a part when the page opens, once (pure CSS, no script).
 * Fades in, rises from --motion-appear-distance below and grows from --motion-appear-scale,
 * on the --ease-spring-appear spring (--motion-appear-duration), after `delay`:
 * the name of a --motion-delay-* token, so parts come one after another.
 * Phones: fade only. Reduce motion: shown at once.
 */
export function Appear({
  children,
  delay,
  className = "",
}: {
  children: ReactNode;
  delay: `--motion-delay-${string}`;
  className?: string;
}) {
  return (
    <div className={`${styles.appear} ${className}`} style={{ animationDelay: `var(${delay})` }}>
      {children}
    </div>
  );
}
