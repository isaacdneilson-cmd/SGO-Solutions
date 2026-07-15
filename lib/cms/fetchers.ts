import { client } from "@/sanity/lib/client";
import { hasSanityEnv } from "@/sanity/env";
import type {
  AboutContent,
  ContactInfo,
  FooterContent,
  HomePageContent,
  NavItem,
  Service,
  Testimonial,
} from "@/types/cms";
import {
  fallbackAbout,
  fallbackContactInfo,
  fallbackFooter,
  fallbackHomePage,
  fallbackNavigation,
  fallbackServices,
  fallbackTestimonials,
} from "./fallbacks";
import {
  aboutQuery,
  contactInfoQuery,
  footerQuery,
  homePageQuery,
  navigationQuery,
  servicesQuery,
  testimonialsQuery,
} from "./queries";

const revalidate = 60;

function logCmsError(scope: string, error: unknown) {
  console.error(`[cms] ${scope} fetch failed`, error);
}

export async function getNavigation() {
  if (!hasSanityEnv) return fallbackNavigation;

  try {
    const data = await client.fetch<{ items?: NavItem[] }>(navigationQuery, {}, { next: { revalidate } });
    return data?.items?.length ? data.items : fallbackNavigation;
  } catch (error) {
    logCmsError("navigation", error);
    return fallbackNavigation;
  }
}

export async function getHomePageContent() {
  if (!hasSanityEnv) return fallbackHomePage;

  let data: Partial<HomePageContent> | null = null;
  try {
    data = await client.fetch<Partial<HomePageContent> | null>(homePageQuery, {}, { next: { revalidate } });
  } catch (error) {
    logCmsError("homePage", error);
    return fallbackHomePage;
  }

  return {
    ...fallbackHomePage,
    ...data,
    hero: {
      ...fallbackHomePage.hero,
      ...data?.hero,
    },
    whySgoItems: data?.whySgoItems?.length ? data.whySgoItems : fallbackHomePage.whySgoItems,
    industries: data?.industries?.length ? data.industries : fallbackHomePage.industries,
  } satisfies HomePageContent;
}

export async function getAboutContent() {
  if (!hasSanityEnv) return fallbackAbout;

  let data: Partial<AboutContent> | null = null;
  try {
    data = await client.fetch<Partial<AboutContent> | null>(aboutQuery, {}, { next: { revalidate } });
  } catch (error) {
    logCmsError("aboutPage", error);
    return fallbackAbout;
  }

  return {
    ...fallbackAbout,
    ...data,
    values: data?.values?.length ? data.values : fallbackAbout.values,
  } satisfies AboutContent;
}

export async function getServices() {
  if (!hasSanityEnv) return fallbackServices;

  try {
    const data = await client.fetch<Service[] | null>(servicesQuery, {}, { next: { revalidate } });
    return data?.length ? data : fallbackServices;
  } catch (error) {
    logCmsError("services", error);
    return fallbackServices;
  }
}

export async function getTestimonials() {
  if (!hasSanityEnv) return fallbackTestimonials;

  try {
    const data = await client.fetch<Testimonial[] | null>(testimonialsQuery, {}, { next: { revalidate } });
    return data?.length ? data : fallbackTestimonials;
  } catch (error) {
    logCmsError("testimonials", error);
    return fallbackTestimonials;
  }
}

export async function getContactInfo() {
  if (!hasSanityEnv) return fallbackContactInfo;

  let data: Partial<ContactInfo> | null = null;
  try {
    data = await client.fetch<Partial<ContactInfo> | null>(contactInfoQuery, {}, { next: { revalidate } });
  } catch (error) {
    logCmsError("contactInfo", error);
    return fallbackContactInfo;
  }

  return {
    ...fallbackContactInfo,
    ...data,
  } satisfies ContactInfo;
}

export async function getFooter() {
  if (!hasSanityEnv) return fallbackFooter;

  let data: Partial<FooterContent> | null = null;
  try {
    data = await client.fetch<Partial<FooterContent> | null>(footerQuery, {}, { next: { revalidate } });
  } catch (error) {
    logCmsError("footer", error);
    return fallbackFooter;
  }

  return {
    ...fallbackFooter,
    ...data,
  } satisfies FooterContent;
}
