import { notFound } from "next/navigation";
import { PreAcademic, PreSpelling, PreTopicWords } from "@/components/PreWords";
import { getPreLevel, levelUnits, PRE_LEVELS } from "@/lib/pre-ielts";

/** Academic words are for Bridge only. */
const parts = (levelId: string) => ["spelling", ...(levelId === "bridge" ? ["academic-words"] : [])];

export function generateStaticParams() {
  return PRE_LEVELS.flatMap((l) => [...parts(l.id), ...levelUnits(l.stage).map((u) => u.slug)].map((part) => ({ level: l.id, part })));
}

export async function generateMetadata({ params }: PageProps<"/pre-ielts/vocabulary/[level]/[part]">) {
  const { level: id, part } = await params;
  const level = getPreLevel(id);
  const name = part === "spelling" ? "Spelling" : part === "academic-words" ? "First academic words" : level && levelUnits(level.stage).find((u) => u.slug === part)?.topic;
  return { title: `${name ?? "Words"} · ${level?.name ?? "Vocabulary"} · Pre-IELTS · Mr Seanie` };
}

export default async function PreVocabPartPage({ params }: PageProps<"/pre-ielts/vocabulary/[level]/[part]">) {
  const { level: id, part } = await params;
  const level = getPreLevel(id);
  if (!level) notFound();
  if (parts(level.id).includes(part)) return part === "spelling" ? <PreSpelling levelId={level.id} /> : <PreAcademic />;
  const unit = levelUnits(level.stage).find((u) => u.slug === part);
  if (!unit) notFound();
  return <PreTopicWords unit={unit} />;
}
