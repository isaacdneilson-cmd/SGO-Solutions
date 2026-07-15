import { ContactForm } from "@/components/forms/contact-form";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Container } from "@/components/shared/container";
import { Card, CardContent } from "@/components/ui/card";
import type { ContactInfo } from "@/types/cms";

type ContactSectionProps = {
  content: ContactInfo;
};

export function ContactSection({ content }: ContactSectionProps) {
  return (
    <section className="bg-slate-50 py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Start a conversation with SGO Solutions."
          description="Tell us about your environment and goals. We'll follow up with practical next steps."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <Card>
              <CardContent className="pt-6">
                <ContactForm />
              </CardContent>
            </Card>
          </Reveal>
          <Reveal delay={0.08}>
            <Card className="h-full">
              <CardContent className="space-y-5 pt-6">
                <h3 className="text-xl font-semibold text-slate-900">{content.heading}</h3>
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Email</p>
                  <p className="text-sm text-slate-700">{content.email}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Phone</p>
                  <p className="text-sm text-slate-700">{content.phone}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Office</p>
                  <p className="text-sm text-slate-700">{content.officeName}</p>
                  <p className="text-sm text-slate-600">{content.officeAddress}</p>
                </div>
                <div className="overflow-hidden rounded-xl border border-slate-200">
                  {content.mapEmbedUrl ? (
                    <iframe
                      title="Office location map"
                      src={content.mapEmbedUrl}
                      loading="lazy"
                      className="h-48 w-full"
                    />
                  ) : (
                    <div className="flex h-48 items-center justify-center bg-slate-100 text-sm text-slate-500">
                      Google Map placeholder
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
