import { client } from "@/sanity/lib/client";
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

export async function getNavigation() {
  const data = await client.fetch<{ items?: NavItem[] }>(navigationQuery, {}, { next: { revalidate } });
  return data?.items?.length ? data.items : fallbackNavigation;
}

export async function getHomePageContent() {
  const data = await client.fetch<Partial<HomePageContent> | null>(homePageQuery, {}, { next: { revalidate } });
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
  const data = await client.fetch<Partial<AboutContent> | null>(aboutQuery, {}, { next: { revalidate } });
  return {
    ...fallbackAbout,
    ...data,
    values: data?.values?.length ? data.values : fallbackAbout.values,
  } satisfies AboutContent;
}

export async function getServices() {
  const data = await client.fetch<Service[] | null>(servicesQuery, {}, { next: { revalidate } });
  return data?.length ? data : fallbackServices;
}

export async function getTestimonials() {
  const data = await client.fetch<Testimonial[] | null>(testimonialsQuery, {}, { next: { revalidate } });
  return data?.length ? data : fallbackTestimonials;
}

export async function getContactInfo() {
  const data = await client.fetch<Partial<ContactInfo> | null>(contactInfoQuery, {}, { next: { revalidate } });
  return {
    ...fallbackContactInfo,
    ...data,
  } satisfies ContactInfo;
}

export async function getFooter() {
  const data = await client.fetch<Partial<FooterContent> | null>(footerQuery, {}, { next: { revalidate } });
  return {
    ...fallbackFooter,
    ...data,
  } satisfies FooterContent;
}
