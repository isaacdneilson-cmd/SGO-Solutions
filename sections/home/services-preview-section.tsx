import Link from "next/link";

import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Container } from "@/components/shared/container";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Service } from "@/types/cms";

type ServicesPreviewSectionProps = {
  heading: string;
  intro: string;
  services: Service[];
};

export function ServicesPreviewSection({ heading, intro, services }: ServicesPreviewSectionProps) {
  return (
    <section className="bg-slate-50 py-20 sm:py-24">
      <Container>
        <SectionHeading title={heading} description={intro} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.05}>
              <Card className="h-full transition-transform hover:-translate-y-0.5">
                <CardHeader>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600">{service.description}</p>
                  <Link
                    href="/services"
                    className="mt-4 inline-flex text-sm font-medium text-emerald-900 hover:text-emerald-700"
                  >
                    Learn more
                  </Link>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
