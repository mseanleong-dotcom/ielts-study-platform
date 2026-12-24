import Link from "next/link";
import { notFound } from "next/navigation";
import { PreSkillUnits } from "@/components/PreIelts";
import { PRE_SKILLS } from "@/lib/pre-ielts";

export function generateStaticParams() {
  return PRE_SKILLS.map((s) => ({ skill: s.id }));
}

export async function generateMetadata({ params }: PageProps<"/pre-ielts/practise/[skill]">) {
  const { skill } = await params;
  return { title: `${PRE_SKILLS.find((s) => s.id === skill)?.name ?? "Practise"} · Pre-IELTS · Mr Seanie` };
}

export default async function PreSkillPage({ params }: PageProps<"/pre-ielts/practise/[skill]">) {
  const { skill } = await params;
  const found = PRE_SKILLS.find((s) => s.id === skill);
  if (!found) notFound();
  return (
    <div className="home">
      <section className="intro">
        <p className="crumb"><Link href="/pre-ielts">Pre-IELTS</Link> · Practise by skill</p>
        <h1>{found.name}</h1>
        <p>{found.blurb} Each one is part of a unit, so do the unit&apos;s words first if the topic is new.</p>
      </section>
      <section>
        <PreSkillUnits skill={found.id} />
        {found.id === "sounds" && <p><Link href="/pre-ielts/sound-chart">See all 44 sounds of English</Link></p>}
      </section>
    </div>
  );
}
