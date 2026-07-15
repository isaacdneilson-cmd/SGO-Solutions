import type { Metadata } from "next";

import { ServicesGridSection } from "@/sections/services/services-grid-section";
import { getServices } from "@/lib/cms/fetchers";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore SGO Solutions services including cybersecurity, managed IT, cloud infrastructure, and technology strategy.",
};

export default async function ServicesPage() {
  const services = await getServices();

  return <ServicesGridSection services={services} />;
}
