import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Container } from "@/components/shared/container";
import { Card, CardContent } from "@/components/ui/card";
import type { AboutContent } from "@/types/cms";

type AboutContentSectionProps = {
  content: AboutContent;
};

export function AboutContentSection({ content }: AboutContentSectionProps) {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="About"
          title="Grounded technology partnerships that grow over time."
          description="We combine enterprise-level expertise with a calm, relational approach to technology leadership."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <Card className="h-full bg-slate-50/80">
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold text-slate-900">Mission</h3>
                <p className="mt-4 text-slate-600">{content.mission}</p>
              </CardContent>
            </Card>
          </Reveal>
          <Reveal delay={0.06}>
            <Card className="h-full bg-slate-50/80">
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold text-slate-900">Vision</h3>
                <p className="mt-4 text-slate-600">{content.vision}</p>
              </CardContent>
            </Card>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="mt-10 rounded-3xl bg-emerald-950/95 p-8 text-emerald-50 sm:p-10">
          <h3 className="text-xl font-semibold">Values</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {content.values.map((value) => (
              <li key={value} className="rounded-xl bg-white/8 px-4 py-3 text-sm">
                {value}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
