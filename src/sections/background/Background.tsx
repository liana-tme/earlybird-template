import Image from "next/image";
import type { BackgroundContent } from "./content";

/*
 * Background: a soft picture fixed to the top of the window, behind every page.
 * It does not move when the page scrolls; the content scrolls over it.
 * Height --spacing-background, full window width, cropped from the centre (cover).
 * Mounted once in src/app/layout.tsx, before the page wrapper (which sits above it).
 */
export function Background({ content }: { content: BackgroundContent }) {
  return (
    <figure className="pointer-events-none fixed inset-x-0 top-0 z-0 m-0 h-background">
      <Image src={content.image.src} alt={content.image.alt} fill priority sizes="100vw" className="object-cover" />
    </figure>
  );
}
