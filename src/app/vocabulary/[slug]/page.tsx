import { notFound } from "next/navigation";
import { VocabTopicView } from "@/components/Vocabulary";
import { getVocabTopic, VOCAB_TOPICS } from "@/content/vocabulary";

export function generateStaticParams() {
  return VOCAB_TOPICS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/vocabulary/[slug]">) {
  const { slug } = await params;
  const topic = getVocabTopic(slug);
  return { title: `${topic?.name ?? "Vocabulary"} · Vocabulary · IELTS Academic Prep` };
}

export default async function VocabTopicPage({ params }: PageProps<"/vocabulary/[slug]">) {
  const { slug } = await params;
  const topic = getVocabTopic(slug);
  if (!topic) notFound();
  const i = VOCAB_TOPICS.indexOf(topic);
  const next = VOCAB_TOPICS[(i + 1) % VOCAB_TOPICS.length];
  return <VocabTopicView key={topic.slug} topic={topic} next={next} />;
}
