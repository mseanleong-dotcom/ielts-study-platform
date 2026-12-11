import Link from "next/link";
import { GuideView } from "@/components/GuideView";
import { SPEAKING_GUIDE } from "@/content/guides";
import { SPEAKING_TESTS } from "@/content/speaking";

export const metadata = { title: "Speaking step by step · IELTS Academic Prep" };

export default function SpeakingGuidePage() {
  return (
    <GuideView guide={SPEAKING_GUIDE} back={{ href: "/#speaking", name: "Learning path" }}>
      <div className="row start">
        <Link className="btn primary" href={`/speaking/walkthrough/${SPEAKING_TESTS[0].id}`}>Guided walkthrough</Link>
        <Link className="btn" href={`/speaking/mock/${SPEAKING_TESTS[0].id}`}>Formal mock test</Link>
        <Link className="btn" href="/criteria#speaking">Band criteria</Link>
      </div>
    </GuideView>
  );
}
