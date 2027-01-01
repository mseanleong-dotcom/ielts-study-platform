import Link from "next/link";
import { notFound } from "next/navigation";
import { PreVocabLevel } from "@/components/PreWords";
import { getPreLevel, PRE_LEVELS, preVocabHref } from "@/lib/pre-ielts";

export function generateStaticParams() {
  return PRE_LEVELS.map((l) => ({ level: l.id }));
}

export async function generateMetadata({ params }: PageProps<"/pre-ielts/vocabulary/[level]">) {
  const level = getPreLevel((await params).level);
  return { title: `${level?.name ?? "Level"} vocabulary · Pre-IELTS · Mr Seanie` };
}

export default async function PreVocabLevelPage({ params }: PageProps<"/pre-ielts/vocabulary/[level]">) {
  const level = getPreLevel((await params).level);
  if (!level) notFound();
  const other = PRE_LEVELS.filter((l) => Math.abs(l.stage - level.stage) === 1);
  return (
    <div className="home">
      <section className="intro">
        <p className="crumb"><Link href="/pre-ielts">Pre-IELTS</Link> · <Link href="/pre-ielts/vocabulary">Vocabulary</Link> · {level.name}</p>
        <h1>{level.name} vocabulary</h1>
        <p>{level.stage === 3 ? "Words that help you to move from B1 to IELTS." : `Words that ${level.name} students need, from the ${level.name} units.`}</p>
        {other.map((l) => <p key={l.id} className="note">{l.stage < level.stage ? "Too hard? Go back" : "Too easy? Go on"} to <Link href={preVocabHref(l.id)}>{l.name} vocabulary</Link>.</p>)}
      </section>
      <PreVocabLevel levelId={level.id} />
    </div>
  );
}
