import { notFound } from "next/navigation";
import { TestPlayer } from "@/components/TestPlayer";
import { getTest, READING_TESTS } from "@/content/tests";

export function generateStaticParams() {
  return READING_TESTS.map((t) => ({ id: t.id }));
}

export default async function TestPage({ params }: PageProps<"/test/[id]">) {
  const { id } = await params;
  const test = getTest(id);
  if (!test) notFound();
  return <TestPlayer test={test} />;
}
