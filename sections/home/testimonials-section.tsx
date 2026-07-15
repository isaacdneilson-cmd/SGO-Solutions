import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Container } from "@/components/shared/container";
import { Card, CardContent } from "@/components/ui/card";
import type { Testimonial } from "@/types/cms";

type TestimonialsSectionProps = {
  heading: string;
  testimonials: Testimonial[];
};

export function TestimonialsSection({ heading, testimonials }: TestimonialsSectionProps) {
  return (
    <section className="bg-slate-50 py-20 sm:py-24">
      <Container>
        <SectionHeading title={heading} description="Client testimonial placeholders until final approvals." />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <Reveal key={`${testimonial.name}-${index}`} delay={index * 0.08}>
              <Card className="h-full">
                <CardContent className="pt-6">
                  <p className="text-lg leading-8 text-slate-700">&ldquo;{testimonial.quote}&rdquo;</p>
                  <p className="mt-6 text-sm font-semibold text-slate-900">{testimonial.name}</p>
                  <p className="text-sm text-slate-600">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
