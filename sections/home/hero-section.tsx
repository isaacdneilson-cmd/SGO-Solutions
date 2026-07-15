import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/shared/reveal";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import type { HeroContent } from "@/types/cms";

type HeroSectionProps = {
  hero: HeroContent;
};

export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 bg-slate-900 text-white">
      <Image
        src={hero.backgroundImageUrl}
        alt="Misty mountain landscape"
        fill
        priority
        className="object-cover object-center opacity-55"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(10,19,31,0.45),rgba(10,19,31,0.72))]" />
      <Container className="relative py-28 sm:py-34 lg:py-40">
        <Reveal className="max-w-3xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-100/90">
            {hero.eyebrow}
          </p>
          <h1 className="text-balance whitespace-pre-line text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {hero.headline}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-100/90">{hero.subheadline}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button asChild size="lg">
              <Link href={hero.primaryCtaHref}>{hero.primaryCtaLabel}</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href={hero.secondaryCtaHref}>{hero.secondaryCtaLabel}</Link>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
