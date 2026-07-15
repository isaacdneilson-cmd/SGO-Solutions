import Link from "next/link";

import { Reveal } from "@/components/shared/reveal";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";

type CtaSectionProps = {
  heading: string;
  body: string;
  buttonLabel: string;
  buttonHref: string;
};

export function CtaSection({ heading, body, buttonLabel, buttonHref }: CtaSectionProps) {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <Reveal className="overflow-hidden rounded-3xl bg-slate-950 px-8 py-14 text-white sm:px-12">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">{heading}</h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-200">{body}</p>
          <Button asChild size="lg" variant="secondary" className="mt-8">
            <Link href={buttonHref}>{buttonLabel}</Link>
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
