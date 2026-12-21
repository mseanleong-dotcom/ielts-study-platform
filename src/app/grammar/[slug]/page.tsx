import { notFound } from "next/navigation";
import { GrammarLevelView } from "@/components/Grammar";
import { getGrammarLevel, GRAMMAR_LEVELS } from "@/content/grammar";

export function generateStaticParams() {
  return GRAMMAR_LEVELS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/grammar/[slug]">) {
  const { slug } = await params;
  const level = getGrammarLevel(slug);
  return { title: `${level ? `Band ${level.band}` : "Grammar"} · Grammar · IELTS Academic Prep` };
}

export default async function GrammarLevelPage({ params }: PageProps<"/grammar/[slug]">) {
  const { slug } = await params;
  const level = getGrammarLevel(slug);
  if (!level) notFound();
  return <GrammarLevelView key={level.slug} level={level} />;
}
