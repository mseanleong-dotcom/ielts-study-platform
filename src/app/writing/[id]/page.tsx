import { notFound } from "next/navigation";
import { WritingPlayer } from "@/components/WritingPlayer";
import { getPrompt, getWritingTest, WRITING_PROMPTS, WRITING_TESTS } from "@/content/writing/prompts";

export function generateStaticParams() {
  return [...WRITING_PROMPTS, ...WRITING_TESTS].map((x) => ({ id: x.id }));
}

export default async function WritingTaskPage({ params }: PageProps<"/writing/[id]">) {
  const { id } = await params;
  const test = getWritingTest(id);
  if (test) {
    const prompts = [getPrompt(test.task1), getPrompt(test.task2)];
    if (prompts.some((p) => !p)) notFound();
    return <WritingPlayer key={id} test={test} prompts={prompts.filter((p) => p !== undefined)} />;
  }
  const prompt = getPrompt(id);
  if (!prompt) notFound();
  return <WritingPlayer key={id} prompts={[prompt]} />;
}
