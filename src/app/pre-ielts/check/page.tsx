import Link from "next/link";
import { PreCheck } from "@/components/PreCheck";

export const metadata = { title: "Placement test: Find your level · Pre-IELTS · Mr Seanie" };

export default function PreCheckPage() {
  return (
    <div className="home">
      <section className="intro">
        <p className="crumb"><Link href="/pre-ielts">Pre-IELTS</Link></p>
        <h1>Placement test: Find your level</h1>
        <p>Answer 20 questions on grammar, words, reading and listening, and we show you which unit to start with. It takes about 10 minutes. Don&apos;t guess. If you don&apos;t know, choose &quot;I&apos;m not sure&quot;.</p>
        <p className="note">There is no time limit. You can also skip this and <Link href="/pre-ielts">choose a level yourself</Link>.</p>
      </section>
      <PreCheck />
    </div>
  );
}
