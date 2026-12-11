import Link from "next/link";
import { GuideView } from "@/components/GuideView";
import { WRITING_GUIDE } from "@/content/guides";
import { WRITING_TESTS } from "@/content/writing/prompts";

export const metadata = { title: "Writing step by step · IELTS Academic Prep" };

export default function WritingGuidePage() {
  return (
    <GuideView guide={WRITING_GUIDE} back={{ href: "/writing", name: "Writing" }}>
      <div className="row start">
        <Link className="btn primary" href="/writing/walkthrough/t1-cycling">Guided walkthrough: Task 1</Link>
        <Link className="btn primary" href="/writing/walkthrough/t2-transport">Guided walkthrough: Task 2</Link>
        <Link className="btn" href={`/writing/mock/${WRITING_TESTS[0].id}`}>Formal mock test</Link>
        <Link className="btn" href="/criteria#writing">Band criteria</Link>
      </div>
    </GuideView>
  );
}
