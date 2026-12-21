import type { Metadata } from "next";
import Link from "next/link";
import { Fredoka, Lilita_One, Source_Serif_4 } from "next/font/google";
import { AuthStatus } from "@/components/AuthStatus";
import { SiteNav } from "@/components/SiteNav";
import { BRAND } from "@/content/brand";
import "./globals.css";

// Mr Seanie brand fonts: Fredoka for body text and buttons, Lilita One for big headings.
const sans = Fredoka({ variable: "--font-sans", subsets: ["latin"] });
const display = Lilita_One({ variable: "--font-display", subsets: ["latin"], weight: "400" });
const serif = Source_Serif_4({ variable: "--font-serif", subsets: ["latin"] });

export const metadata: Metadata = {
  title: BRAND.siteName,
  description: "Mr Seanie 風車英文: learn IELTS Academic and the Macau JAE English paper step by step, then practise until you feel ready.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${serif.variable}`}>
      <body>
        <header className="site">
          <Link href="/" className="brand" aria-label={`${BRAND.siteName} home`}>
            {/* Brand guide: the full logo needs at least 160px; phones show the windmill icon (48px) instead. */}
            <picture>
              <source media="(max-width: 760px)" srcSet={BRAND.icon} />
              <img src={BRAND.logo} alt={BRAND.siteName} width={162} height={80} />
            </picture>
          </Link>
          <SiteNav />
          <div className="grow" />
          <AuthStatus />
          {/* Mr Seanie himself, peeking over the bottom edge of the top bar: decoration only. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={BRAND.bust} alt="" className="site-mascot" width={90} height={90} />
        </header>
        <main className="main">{children}</main>
      </body>
    </html>
  );
}
