import type { Metadata } from "next";

import { ContactSection } from "@/sections/contact/contact-section";
import { getContactInfo } from "@/lib/cms/fetchers";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact SGO Solutions to discuss your IT consulting, security, and infrastructure goals.",
};

export default async function ContactPage() {
  const contactInfo = await getContactInfo();

  return <ContactSection content={contactInfo} />;
}
