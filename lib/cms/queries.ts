import { groq } from "next-sanity";

export const navigationQuery = groq`
  *[_type == "navigation"][0]{
    items[]{
      label,
      href
    }
  }
`;

export const homePageQuery = groq`
  *[_type == "homePage"][0]{
    hero{
      eyebrow,
      headline,
      subheadline,
      primaryCtaLabel,
      primaryCtaHref,
      secondaryCtaLabel,
      secondaryCtaHref,
      "backgroundImageUrl": backgroundImage.asset->url
    },
    whySgoHeading,
    whySgoItems[]{
      title,
      description
    },
    servicesPreviewHeading,
    servicesPreviewIntro,
    industriesHeading,
    industries,
    testimonialsHeading,
    ctaHeading,
    ctaBody,
    ctaButtonLabel,
    ctaButtonHref
  }
`;

export const aboutQuery = groq`
  *[_type == "aboutPage"][0]{
    mission,
    vision,
    values
  }
`;

export const servicesQuery = groq`
  *[_type == "service"] | order(title asc) {
    title,
    "slug": slug.current,
    description,
    benefits,
    ctaLabel,
    ctaHref
  }
`;

export const testimonialsQuery = groq`
  *[_type == "testimonial"] | order(_createdAt desc) {
    quote,
    name,
    role,
    company
  }
`;

export const contactInfoQuery = groq`
  *[_type == "contactInfo"] | order(_updatedAt desc)[0]{
    heading,
    email,
    phone,
    officeName,
    officeAddress,
    mapEmbedUrl
  }
`;

export const footerQuery = groq`
  *[_type == "footer"][0]{
    tagline,
    copyrightText
  }
`;
