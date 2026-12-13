/*
 * SocialButton: a small dark square (social, rounded-social, bg-black, shadow-raised-soft) with a light line icon
 * (social-icon, `soft`), linking to a social profile in a new tab. Hover: a stronger glow inside (shadow-raised-hover).
 * Icons are SVG files in public/icons/, used as a stencil so the colour comes from the site.
 */
import styles from "./SocialButton.module.css";

export type SocialLink = {
  /** The network's name, read out by screen readers. */
  label: string;
  /** Link to your profile. */
  href: string;
  /** An icon file in public/icons/ (e.g. /icons/threads.svg). */
  icon: string;
};

export function SocialButton({ link }: { link: SocialLink }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener"
      aria-label={link.label}
      className={`${styles.button} flex size-social items-center justify-center rounded-social bg-black shadow-raised-soft`}
    >
      <span className={`${styles.icon} block size-social-icon bg-soft`} style={{ maskImage: `url(${link.icon})` }} aria-hidden="true" />
    </a>
  );
}
