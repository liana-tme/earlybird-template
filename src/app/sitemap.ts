/*
 * /sitemap.xml — every page search engines should know about. The thanks page stays out
 * (it is not for search results).
 * Adding a page? Add its address to `pages` below (the launch check reports pages that are missing).
 */
import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

const pages = ["/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({ url: p === "/" ? siteUrl : `${siteUrl}${p}` }));
}
