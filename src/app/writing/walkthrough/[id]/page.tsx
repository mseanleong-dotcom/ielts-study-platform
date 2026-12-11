import { notFound } from "next/navigation";
import { WritingWalkthrough } from "@/components/WritingWalkthrough";
import { getPrompt, WRITING_PROMPTS } from "@/content/writing/prompts";

export const metadata = { title: "Writing guided walkthrough · IELTS Academic Prep" };

export function generateStaticParams() {
  return WRITING_PROMPTS.map((p) => ({ id: p.id }));
}

export default async function WritingWalkthroughPage({ params }: PageProps<"/writing/walkthrough/[id]">) {
  const { id } = await params;
  const prompt = getPrompt(id);
  if (!prompt) notFound();
  return <WritingWalkthrough key={id} prompt={prompt} />;
}
