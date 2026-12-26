import Link from "next/link";
import { PreGrammarRevision } from "@/components/PreIelts";

export const metadata = { title: "Grammar revision · Pre-IELTS · Mr Seanie" };

export default function PreGrammarPage() {
  return (
    <div className="home">
      <section className="intro">
        <p className="crumb"><Link href="/pre-ielts">Pre-IELTS</Link></p>
        <h1>Grammar revision</h1>
        <p>All the grammar from the units in one place. Choose a topic, and open a point to see the rules, examples and common mistakes. Then practise it in its unit.</p>
      </section>
      <PreGrammarRevision />
    </div>
  );
}
