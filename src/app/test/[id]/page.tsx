import { notFound } from "next/navigation";
import { TestPlayer } from "@/components/TestPlayer";
import { getTest, playableTests } from "@/content/tests";

export function generateStaticParams() {
  return playableTests().map((t) => ({ id: t.id }));
}

export default async function TestPage({ params }: PageProps<"/test/[id]">) {
  const { id } = await params;
  const test = getTest(id);
  if (!test) notFound();
  return <TestPlayer test={test} />;
}
