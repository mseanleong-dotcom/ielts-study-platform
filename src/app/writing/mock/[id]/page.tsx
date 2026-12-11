import { notFound } from "next/navigation";
import { WritingMockStart } from "@/components/WritingMockStart";
import { getPrompt, getWritingTest, WRITING_TESTS } from "@/content/writing/prompts";

export const metadata = { title: "Formal Writing mock · IELTS Academic Prep" };

export function generateStaticParams() {
  return WRITING_TESTS.map((t) => ({ id: t.id }));
}

export default async function WritingMockPage({ params }: PageProps<"/writing/mock/[id]">) {
  const { id } = await params;
  const test = getWritingTest(id);
  if (!test) notFound();
  const prompts = [getPrompt(test.task1), getPrompt(test.task2)].filter((p) => p !== undefined);
  if (prompts.length !== 2) notFound();
  return <WritingMockStart key={id} test={test} prompts={prompts} />;
}
