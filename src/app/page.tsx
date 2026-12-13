/*
 * Home: the EarlyBird waitlist page, sections in page order.
 * The background and the footer come from the layout (every page has them).
 * Each section's texts and pictures live in its own content.ts.
 */
import { faqContent } from "@/sections/faq/content";
import { Faq } from "@/sections/faq/Faq";
import { featuresContent } from "@/sections/features/content";
import { Features } from "@/sections/features/Features";
import { heroContent } from "@/sections/hero/content";
import { joinContent } from "@/sections/join/content";
import { Join } from "@/sections/join/Join";
import { stepsContent } from "@/sections/steps/content";
import { Steps } from "@/sections/steps/Steps";
import { missionContent } from "@/sections/mission/content";
import { Mission } from "@/sections/mission/Mission";
import { Hero } from "@/sections/hero/Hero";

export default function Home() {
  return (
    <main>
      <Hero content={heroContent} />
      <Features content={featuresContent} />
      <Mission content={missionContent} />
      <Steps content={stepsContent} />
      <Faq content={faqContent} />
      <Join content={joinContent} />
    </main>
  );
}
