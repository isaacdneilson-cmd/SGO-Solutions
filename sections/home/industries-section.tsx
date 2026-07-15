import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Container } from "@/components/shared/container";

type IndustriesSectionProps = {
  heading: string;
  industries: string[];
};

export function IndustriesSection({ heading, industries }: IndustriesSectionProps) {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading title={heading} />
        <div className="mt-8 flex flex-wrap gap-3">
          {industries.map((industry, index) => (
            <Reveal key={industry} delay={index * 0.05}>
              <span className="inline-flex rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-900 ring-1 ring-emerald-100">
                {industry}
              </span>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
