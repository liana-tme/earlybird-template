/*
 * Tag: a small white pill (bg-white, padding tag-y / tag-x) with one or two words in type-body-s, secondary colour.
 * It names a section or page, above its title (Mission, FAQ, Join, thank-you, 404).
 */
export function Tag({ label }: { label: string }) {
  return <span className="inline-block rounded-full bg-white px-tag-x py-tag-y type-body-s text-text-secondary">{label}</span>;
}
