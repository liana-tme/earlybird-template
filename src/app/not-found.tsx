/*
 * 404: shown for any address that does not exist (kept out of search results automatically).
 * Texts: src/sections/not-found/content.ts.
 */
import type { Metadata } from "next";
import { notFoundContent } from "@/sections/not-found/content";
import { NotFound } from "@/sections/not-found/NotFound";

export const metadata: Metadata = {
  title: notFoundContent.meta.title,
  description: notFoundContent.meta.description,
};

export default function NotFoundPage() {
  return (
    <main>
      <NotFound content={notFoundContent} />
    </main>
  );
}
