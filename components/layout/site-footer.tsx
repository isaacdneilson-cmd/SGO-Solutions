import Link from "next/link";

import { Container } from "@/components/shared/container";
import type { FooterContent, NavItem } from "@/types/cms";

type SiteFooterProps = {
  navItems: NavItem[];
  content: FooterContent;
};

export function SiteFooter({ navItems, content }: SiteFooterProps) {
  return (
    <footer className="border-t border-slate-200/70 bg-slate-950 text-slate-200">
      <Container className="py-14">
        <div className="grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300/80">
              SGO Solutions
            </p>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">{content.tagline}</p>
          </div>
          <div className="flex flex-wrap gap-5 md:justify-end">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-slate-300 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <p className="mt-10 border-t border-slate-700/70 pt-6 text-xs text-slate-400">{content.copyrightText}</p>
      </Container>
    </footer>
  );
}
