import { CtaSection } from "@/sections/home/cta-section";
import { HeroSection } from "@/sections/home/hero-section";
import { IndustriesSection } from "@/sections/home/industries-section";
import { ServicesPreviewSection } from "@/sections/home/services-preview-section";
import { TestimonialsSection } from "@/sections/home/testimonials-section";
import { WhySgoSection } from "@/sections/home/why-sgo-section";
import { LandscapeBreak } from "@/components/shared/landscape-break";
import { getHomePageContent, getServices, getTestimonials } from "@/lib/cms/fetchers";

export default async function Home() {
  const [home, services, testimonials] = await Promise.all([
    getHomePageContent(),
    getServices(),
    getTestimonials(),
  ]);

  return (
    <>
      <HeroSection hero={home.hero} />
      <WhySgoSection heading={home.whySgoHeading} items={home.whySgoItems} />
      <LandscapeBreak />
      <ServicesPreviewSection
        heading={home.servicesPreviewHeading}
        intro={home.servicesPreviewIntro}
        services={services.slice(0, 6)}
      />
      <IndustriesSection heading={home.industriesHeading} industries={home.industries} />
      <TestimonialsSection heading={home.testimonialsHeading} testimonials={testimonials} />
      <CtaSection
        heading={home.ctaHeading}
        body={home.ctaBody}
        buttonLabel={home.ctaButtonLabel}
        buttonHref={home.ctaButtonHref}
      />
    </>
  );
}
