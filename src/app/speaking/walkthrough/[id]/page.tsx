import { notFound } from "next/navigation";
import { SpeakingMockStart } from "@/components/SpeakingMockStart";
import { getSpeakingTest, SPEAKING_TESTS } from "@/content/speaking";

export const metadata = { title: "Speaking guided walkthrough · IELTS Academic Prep" };

export function generateStaticParams() {
  return SPEAKING_TESTS.map((t) => ({ id: t.id }));
}

export default async function Page({ params }: PageProps<"/speaking/walkthrough/[id]">) {
  const { id } = await params;
  const test = getSpeakingTest(id);
  if (!test) notFound();
  return <SpeakingMockStart key={id} test={test} mode="walkthrough" />;
}
