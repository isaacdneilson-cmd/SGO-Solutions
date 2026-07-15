import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Container } from "@/components/shared/container";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { WhySgoItem } from "@/types/cms";

type WhySgoSectionProps = {
  heading: string;
  items: WhySgoItem[];
};

export function WhySgoSection({ heading, items }: WhySgoSectionProps) {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading title={heading} description="A partnership model designed for resilient, steady growth." />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <Card className="h-full bg-slate-50/60">
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-7 text-slate-600">{item.description}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
