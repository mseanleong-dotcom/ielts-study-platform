import { PreGrammarHead, PreSkillUnits } from "@/components/PreIelts";

export const metadata = { title: "Grammar · Pre-IELTS · Mr Seanie" };

export default function PreGrammarPage() {
  return (
    <div className="home">
      <PreGrammarHead view="unit" />
      <PreSkillUnits skill="grammar" />
    </div>
  );
}
