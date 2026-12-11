import { notFound } from "next/navigation";
import { SpeakingTestStart } from "@/components/SpeakingTestStart";
import { getSpeakingTest, SPEAKING_TESTS } from "@/content/speaking";

export function generateStaticParams() {
  return SPEAKING_TESTS.map((t) => ({ id: t.id }));
}

export default async function SpeakingTestPage({ params }: PageProps<"/speaking/test/[id]">) {
  const { id } = await params;
  const test = getSpeakingTest(id);
  if (!test) notFound();
  return <SpeakingTestStart test={test} />;
}
