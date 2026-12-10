import { notFound } from "next/navigation";
import { ListeningPlayer } from "@/components/ListeningPlayer";
import { getListeningTest, LISTENING_TESTS } from "@/content/listening-tests";

export function generateStaticParams() {
  return LISTENING_TESTS.map((t) => ({ id: t.id }));
}

export default async function ListeningTestPage({ params }: PageProps<"/listening/[id]">) {
  const { id } = await params;
  const test = getListeningTest(id);
  if (!test || test.id.startsWith("placement")) notFound();
  return <ListeningPlayer test={test} />;
}
