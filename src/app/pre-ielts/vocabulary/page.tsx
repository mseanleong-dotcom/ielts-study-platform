import Link from "next/link";
import { PreVocabLevels } from "@/components/PreWords";

export const metadata = { title: "Vocabulary · Pre-IELTS · Mr Seanie" };

export default function PreVocabularyPage() {
  return (
    <div className="home">
      <section className="intro">
        <p className="crumb"><Link href="/pre-ielts">Pre-IELTS</Link></p>
        <h1>Vocabulary</h1>
        <p>All the words from the units in one place, at your level. Listen to them, check that you know them, and practise spelling them.</p>
      </section>
      <section>
        <h2>Choose your level</h2>
        <PreVocabLevels />
        <p className="note">Not sure? <Link href="/pre-ielts/check">Find your level</Link> with a placement test. You can change level at any time.</p>
      </section>
    </div>
  );
}
