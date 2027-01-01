import { PreGrammarHead, PreGrammarRevision } from "@/components/PreIelts";

export const metadata = { title: "Grammar by topic · Pre-IELTS · Mr Seanie" };

export default function PreGrammarTopicsPage() {
  return (
    <div className="home">
      <PreGrammarHead view="topic" />
      <PreGrammarRevision />
    </div>
  );
}
