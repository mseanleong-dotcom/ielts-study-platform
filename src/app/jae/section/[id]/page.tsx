import Link from "next/link";
import { notFound } from "next/navigation";
import { JaeSectionUnits } from "@/components/Jae";
import { JAE_PAPER, JAE_PART_B_HISTORY, JAE_SECTIONS, type JaeSection } from "@/content/jae";

const IDS = Object.keys(JAE_SECTIONS) as JaeSection[];
const isSection = (id: string): id is JaeSection => (IDS as string[]).includes(id);

const NEXT: Record<JaeSection, { href: string; label: string }> = {
  language: { href: "/jae/section/reading", label: "Next: Section 2: Reading" },
  reading: { href: "/jae/section/writing", label: "Next: Section 3: Writing" },
  writing: { href: "/jae/practice", label: "Next: a practice paper" },
};

export function generateStaticParams() {
  return IDS.map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps<"/jae/section/[id]">) {
  const { id } = await params;
  return { title: `${isSection(id) ? JAE_SECTIONS[id].name : "Section"} · JAE English · IELTS Academic Prep` };
}

export default async function JaeSectionPage({ params }: PageProps<"/jae/section/[id]">) {
  const { id } = await params;
  if (!isSection(id)) notFound();
  const parts = JAE_PAPER.filter((p) => p.section === id);
  return (
    <div className="home">
      <section className="intro">
        <p className="crumb"><Link href="/jae">JAE English</Link> · {JAE_SECTIONS[id].name}</p>
        <h1>{JAE_SECTIONS[id].name}</h1>
        <p>{JAE_SECTIONS[id].marks} marks. In the paper:</p>
        <ul className="tips">{parts.map((p) => <li key={p.part}><b>{p.part}</b> ({p.marks} marks): {p.what}</li>)}</ul>
        {id === "language" && (
          <p className="note">
            Part B is a cloze in some years and spotting errors in others ({JAE_PART_B_HISTORY.map((h) => `${h.year} ${h.part.toLowerCase()}`).join(", ")}), so both are here.
          </p>
        )}
      </section>
      <section>
        <h2>Parts to work through</h2>
        <p className="muted">Open a part to start with Learn, then move through its steps.</p>
        <JaeSectionUnits section={id} />
        <div className="row start"><Link className="btn" href="/jae">JAE home</Link><Link className="btn primary" href={NEXT[id].href}>{NEXT[id].label}</Link></div>
      </section>
    </div>
  );
}
