import { notFound } from "next/navigation";
import { JaePaperView } from "@/components/Jae";
import { getJaePaper, JAE_PAPERS } from "@/content/jae-paper";

export function generateStaticParams() {
  return JAE_PAPERS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/jae/practice/[slug]">) {
  const { slug } = await params;
  return { title: `${getJaePaper(slug)?.title ?? "Practice paper"} · JAE English · IELTS Academic Prep` };
}

export default async function JaePaperPage({ params }: PageProps<"/jae/practice/[slug]">) {
  const { slug } = await params;
  const paper = getJaePaper(slug);
  if (!paper) notFound();
  return <JaePaperView key={paper.slug} paper={paper} />;
}
