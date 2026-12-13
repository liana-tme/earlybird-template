/*
 * Thank-you page: the waitlist form sends visitors here (kept out of search results).
 * Texts and links: src/sections/thanks/content.ts.
 */
import type { Metadata } from "next";
import { thanksContent } from "@/sections/thanks/content";
import { Thanks } from "@/sections/thanks/Thanks";

export const metadata: Metadata = {
  title: thanksContent.meta.title,
  description: thanksContent.meta.description,
  robots: { index: false },
};

export default function ThanksPage() {
  return (
    <main>
      <Thanks content={thanksContent} />
    </main>
  );
}
