import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getFooter, getNavigation } from "@/lib/cms/fetchers";
import { SanityLive } from "@/sanity/lib/live";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sgosolutions.com"),
  title: {
    default: "SGO Solutions | Grounded IT Consulting",
    template: "%s | SGO Solutions",
  },
  description:
    "SGO Solutions provides secure, reliable IT consulting and managed services for organizations that value long-term technology partnerships.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [navItems, footer] = await Promise.all([getNavigation(), getFooter()]);

  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-stone-50 text-slate-900">
        <div className="flex min-h-screen flex-col">
          <SiteHeader navItems={navItems} />
          <main className="flex-1">{children}</main>
          <SiteFooter navItems={navItems} content={footer} />
        </div>
        <SanityLive />
      </body>
    </html>
  );
}
