/*
 * Logo: the round brand mark (logo-size circle, raised: soft glow inside, long shadow below).
 * The picture is a square file; it is cut to a circle here.
 */
export type LogoContent = {
  /** A square picture of the mark (SVG or PNG), in public/brand/. */
  src: string;
  /** The brand name, read out by screen readers. */
  alt: string;
};

export function Logo({ content }: { content: LogoContent }) {
  return (
    <span className="block size-logo overflow-hidden rounded-full shadow-raised">
      {/* eslint-disable-next-line @next/next/no-img-element -- a small vector mark, no resizing needed */}
      <img src={content.src} alt={content.alt} className="block size-full" />
    </span>
  );
}
