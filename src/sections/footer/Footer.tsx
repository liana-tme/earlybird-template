import type { FooterContent } from "./content";

/*
 * Footer: a thin line along the top (drawn inside, takes no space), then a few short lines of small text (Body S, secondary colour) in one row.
 *  - Desktop 800px / tablet 720px wide, centred; texts spread from edge to edge.
 *  - Phone: full width, two texts per row (an odd last one takes the whole row), centred in their cells.
 *  - Links: text-link (dark, grey and underlined on hover), open in a new tab.
 */
export function Footer({ content }: { content: FooterContent }) {
  return (
    <footer className="mx-auto w-full max-w-footer shadow-line-top py-footer-y">
      <div className="grid grid-cols-2 gap-footer-gap px-footer-x md:flex md:items-center md:justify-between">
        {content.items.map((item, i) => (
          <p key={i} className="type-body-s text-center last:odd:col-span-2">
            {item.text}
            {item.link && (
              <a className="text-link" href={item.link.href} target="_blank" rel="noopener">
                {item.link.label}
              </a>
            )}
          </p>
        ))}
      </div>
    </footer>
  );
}
