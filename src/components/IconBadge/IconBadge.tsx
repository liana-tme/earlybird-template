import styles from "./IconBadge.module.css";

/*
 * IconBadge: a dark raised circle (black, shadow-raised) with a thin light line icon in the middle (colour `soft`).
 * Two sizes: "md" (`icon` circle, `icon-glyph` icon; feature cards) and "lg" (`icon-lg`, `icon-glyph-lg`; the mission card).
 * The icon is an SVG file; only its shape is used, the colour comes from here.
 */
const sizes = {
  md: { circle: "size-icon", glyph: "size-icon-glyph" },
  lg: { circle: "size-icon-lg", glyph: "size-icon-glyph-lg" },
};

export function IconBadge({ src, size = "md", className = "" }: { src: string; size?: "md" | "lg"; className?: string }) {
  return (
    <span
      className={`flex ${sizes[size].circle} items-center justify-center rounded-full bg-black shadow-raised ${className}`}
      aria-hidden="true"
    >
      <span className={`${styles.glyph} block ${sizes[size].glyph} bg-soft`} style={{ maskImage: `url(${src})` }} />
    </span>
  );
}
