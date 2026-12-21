import type { Metadata } from "next";
import Link from "next/link";
import { Public_Sans, Source_Serif_4 } from "next/font/google";
import { AuthStatus } from "@/components/AuthStatus";
import "./globals.css";

const sans = Public_Sans({ variable: "--font-sans", subsets: ["latin"] });
const serif = Source_Serif_4({ variable: "--font-serif", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IELTS Academic Prep",
  description: "Learn each IELTS Academic question type, then test yourself with timed practice and an estimated band score.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <header className="site">
          <Link href="/" className="brand">IELTS Academic Prep</Link>
          <nav>
            <Link href="/">Learning path</Link>
            <Link href="/reading">Reading</Link>
            <Link href="/listening">Listening</Link>
            <Link href="/writing">Writing</Link>
            <Link href="/speaking">Speaking</Link>
            <Link href="/vocabulary">Vocabulary</Link>
            <Link href="/grammar">Grammar</Link>
            <Link href="/criteria">Band criteria</Link>
            <Link href="/jae">JAE English</Link>
          </nav>
          <div className="grow" />
          <AuthStatus />
        </header>
        <main className="main">{children}</main>
      </body>
    </html>
  );
}
