export type NavItem = {
  label: string;
  href: string;
};

export type HeroContent = {
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  backgroundImageUrl: string;
};

export type WhySgoItem = {
  title: string;
  description: string;
};

export type Service = {
  title: string;
  slug: string;
  description: string;
  benefits: string[];
  ctaLabel: string;
  ctaHref: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

export type ContactInfo = {
  heading: string;
  email: string;
  phone: string;
  officeName: string;
  officeAddress: string;
  mapEmbedUrl: string;
};

export type FooterContent = {
  tagline: string;
  copyrightText: string;
};

export type HomePageContent = {
  hero: HeroContent;
  whySgoHeading: string;
  whySgoItems: WhySgoItem[];
  servicesPreviewHeading: string;
  servicesPreviewIntro: string;
  industriesHeading: string;
  industries: string[];
  testimonialsHeading: string;
  ctaHeading: string;
  ctaBody: string;
  ctaButtonLabel: string;
  ctaButtonHref: string;
};

export type AboutContent = {
  mission: string;
  vision: string;
  values: string[];
};
