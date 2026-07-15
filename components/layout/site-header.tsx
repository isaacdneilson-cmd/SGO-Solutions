import Link from "next/link";

import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import type { NavItem } from "@/types/cms";

type SiteHeaderProps = {
  navItems: NavItem[];
};

export function SiteHeader({ navItems }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-5">
        <Link href="/" className="inline-flex items-center gap-2 text-slate-900">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-900 text-xs font-bold text-white">
            SGO
          </span>
          <span className="text-sm font-semibold tracking-wide">SGO Solutions</span>
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-700 transition-colors hover:text-slate-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Button asChild size="sm" className="md:inline-flex">
          <Link href="/contact">Talk to Us</Link>
        </Button>
      </Container>
    </header>
  );
}
