import Link from "next/link";
import { notFound } from "next/navigation";
import { PreUnitList } from "@/components/PreIelts";
import { getPreLevel, levelUnits, PRE_LEVELS, preLevelHref, preVocabHref } from "@/lib/pre-ielts";

/** Levels that have units. */
const OPEN = PRE_LEVELS.filter((l) => levelUnits(l.stage).length);

export function generateStaticParams() {
  return OPEN.map((l) => ({ level: l.id }));
}

export async function generateMetadata({ params }: PageProps<"/pre-ielts/level/[level]">) {
  const level = getPreLevel((await params).level);
  return { title: `${level?.name ?? "Level"} · Pre-IELTS · Mr Seanie` };
}

export default async function PreLevelPage({ params }: PageProps<"/pre-ielts/level/[level]">) {
  const { level: id } = await params;
  const level = OPEN.find((l) => l.id === id);
  if (!level) notFound();
  const other = OPEN.filter((l) => Math.abs(l.stage - level.stage) === 1);
  return (
    <div className="home">
      <section className="intro">
        <p className="crumb"><Link href="/pre-ielts">Pre-IELTS</Link> · {level.name}</p>
        <h1>{level.stage === 3 ? level.title : `${level.name}: ${level.title}`}</h1>
        <p>{level.about}</p>
        <p>Want to revise the words? Go to <Link href={preVocabHref(level.id)}>{level.name} vocabulary and spelling</Link>.</p>
        {other.map((l) => <p key={l.id} className="note">Is this too {l.stage < level.stage ? "hard? Go back" : "easy? Go on"} to <Link href={preLevelHref(l.id)}>{l.stage === 3 ? l.title : `${l.name}: ${l.title}`}</Link>.</p>)}
      </section>
      <section>
        <h2>Units</h2>
        <PreUnitList stage={level.stage} />
      </section>
    </div>
  );
}
