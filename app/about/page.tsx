import type { Metadata } from "next";

import { LandscapeBreak } from "@/components/shared/landscape-break";
import { AboutContentSection } from "@/sections/about/about-content-section";
import { getAboutContent } from "@/lib/cms/fetchers";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about SGO Solutions' mission, vision, and values for long-term technology partnerships.",
};

export default async function AboutPage() {
  const content = await getAboutContent();

  return (
    <>
      <LandscapeBreak />
      <AboutContentSection content={content} />
    </>
  );
}
