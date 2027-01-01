import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTitle, Zh, ZhGroup } from "@/components/Chinese";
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
        <ZhGroup>
        <PageTitle zh={`${level.name} 詞彙`}>{level.name} vocabulary</PageTitle>
        <p>{level.stage === 3 ? "Words that help you to move from B1 to IELTS." : `Words that ${level.name} students need, from the ${level.name} units.`}<Zh zh={level.stage === 3 ? "幫助你由 B1 進步到 IELTS 的生字。" : `${level.name} 學生需要學會的生字，全部來自 ${level.name} 的單元。`} /></p>
        {other.map((l) => <p key={l.id} className="note">{l.stage < level.stage ? "Too hard? Go back" : "Too easy? Go on"} to <Link href={preVocabHref(l.id)}>{l.name} vocabulary</Link>.<Zh zh={l.stage < level.stage ? `太難？可以先學習 ${l.name} 詞彙。` : `太容易？可以學習 ${l.name} 詞彙。`} /></p>)}
        </ZhGroup>
      </section>
      <PreVocabLevel levelId={level.id} />
    </div>
  );
}
