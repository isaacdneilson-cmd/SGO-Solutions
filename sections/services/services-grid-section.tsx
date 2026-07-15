import Link from "next/link";
import type { ReactNode } from "react";

import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Service } from "@/types/cms";

const serviceIcons = [ShieldIcon, MonitorIcon, CloudIcon, NetworkIcon, CheckIcon, CompassIcon];

type ServicesGridSectionProps = {
  services: Service[];
};

export function ServicesGridSection({ services }: ServicesGridSectionProps) {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="Built for resilient operations and secure growth."
          description="Each service is designed to reduce risk, improve clarity, and create long-term technical stability."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {services.map((service, index) => {
            const Icon = serviceIcons[index % serviceIcons.length];

            return (
              <Reveal key={service.slug} delay={index * 0.05}>
                <Card className="h-full">
                  <CardHeader className="flex-row items-center justify-between gap-3">
                    <CardTitle>{service.title}</CardTitle>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700">
                      <Icon />
                    </span>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-7 text-slate-600">{service.description}</p>
                    <ul className="mt-5 space-y-2">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="text-sm text-slate-700">
                          - {benefit}
                        </li>
                      ))}
                    </ul>
                    <Button asChild variant="secondary" className="mt-6">
                      <Link href={service.ctaHref}>{service.ctaLabel}</Link>
                    </Button>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function IconBase({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
      {children}
    </svg>
  );
}

function ShieldIcon() {
  return (
    <IconBase>
      <path d="M12 3l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6l7-3z" stroke="currentColor" strokeWidth="1.5" />
    </IconBase>
  );
}

function MonitorIcon() {
  return (
    <IconBase>
      <rect x="3" y="5" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 20h6M12 17v3" stroke="currentColor" strokeWidth="1.5" />
    </IconBase>
  );
}

function CloudIcon() {
  return (
    <IconBase>
      <path
        d="M7 18h10a4 4 0 0 0 .3-8A5 5 0 0 0 7.7 8a4 4 0 0 0-.7 8z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </IconBase>
  );
}

function NetworkIcon() {
  return (
    <IconBase>
      <circle cx="5" cy="12" r="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="19" cy="6" r="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="19" cy="18" r="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 12h10M17.4 7.2l-8.6 4.5m8.6 5.1l-8.6-4.5" stroke="currentColor" strokeWidth="1.5" />
    </IconBase>
  );
}

function CheckIcon() {
  return (
    <IconBase>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
      <path d="m8.8 12.3 2.3 2.3 4.1-4.1" stroke="currentColor" strokeWidth="1.5" />
    </IconBase>
  );
}

function CompassIcon() {
  return (
    <IconBase>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
      <path d="m10 14 4-4-1.4 4.7L10 14z" stroke="currentColor" strokeWidth="1.5" />
    </IconBase>
  );
}
