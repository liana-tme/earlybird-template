import type { Metadata } from "next";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/SmoothScroll/SmoothScroll";
import { backgroundContent } from "@/sections/background/content";
import { Background } from "@/sections/background/Background";
import { footerContent } from "@/sections/footer/content";
import { Footer } from "@/sections/footer/Footer";
import { siteUrl } from "@/lib/site";
import "./globals.css";

/*
 * All fonts are self-hosted from src/fonts/ (each folder has the font file and its OFL license).
 * Inter Display: body text, labels and forms. DM Sans: headings.
 * DM Serif Text Italic: the italic accent word in headings.
 */
const interDisplay = localFont({
  src: [
    { path: "../fonts/inter-display/InterDisplay-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/inter-display/InterDisplay-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/inter-display/InterDisplay-SemiBold.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-inter-display",
});
const dmSans = localFont({ src: "../fonts/dm-sans/DMSans-Variable.ttf", weight: "100 1000", variable: "--font-dm-sans" });
const dmSerifText = localFont({
  src: [{ path: "../fonts/dm-serif-text/DMSerifText-Italic.ttf", weight: "400", style: "italic" }],
  variable: "--font-dm-serif-text",
});

/*
 * Site title and description (tab, search engines, link previews). The tab icons are in public/brand/.
 * The site address (link previews, canonical addresses, sitemap) is set in src/lib/site.ts.
 */
const siteTitle = "EarlyBird — Join the Waitlist";
const siteDescription = "Join the EarlyBird waitlist to get early access to our AI-powered productivity platform.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Each page names its own address as the main one, so a copy at another address
  // (e.g. project.vercel.app next to your domain) is not counted as a second site.
  alternates: { canonical: "./" },
  title: siteTitle,
  description: siteDescription,
  openGraph: { title: siteTitle, description: siteDescription, type: "website" },
  // Browser-tab icon: dark mark on light browser themes, light mark on dark ones.
  icons: {
    icon: [
      { url: "/brand/icon-light.svg", media: "(prefers-color-scheme: light)" },
      { url: "/brand/icon-dark.svg", media: "(prefers-color-scheme: dark)" },
    ],
  },
  twitter: { card: "summary_large_image", title: siteTitle, description: siteDescription },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${interDisplay.variable} ${dmSans.variable} ${dmSerifText.variable}`}>
      <body>
        <SmoothScroll />
        {/* Every page: the cloud picture fixed behind, the page itself above it, then the footer. */}
        <Background content={backgroundContent} />
        <div className="relative">
          {children}
          <Footer content={footerContent} />
        </div>
      </body>
    </html>
  );
}
