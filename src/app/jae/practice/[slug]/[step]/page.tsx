import { notFound } from "next/navigation";
import { JaePaperView } from "@/components/Jae";
import { getJaePaper, JAE_PAPERS } from "@/content/jae-paper";
import { paperSteps } from "@/lib/jae-steps";

export function generateStaticParams() {
  return JAE_PAPERS.flatMap((p) => paperSteps(p).map((s) => ({ slug: p.slug, step: s.id })));
}

export async function generateMetadata({ params }: PageProps<"/jae/practice/[slug]/[step]">) {
  const { slug, step } = await params;
  const paper = getJaePaper(slug);
  const name = paper && paperSteps(paper).find((s) => s.id === step)?.name;
  return { title: `${name ?? "Section"} · ${paper?.title ?? "Practice paper"} · JAE English · IELTS Academic Prep` };
}

export default async function JaePaperStepPage({ params }: PageProps<"/jae/practice/[slug]/[step]">) {
  const { slug, step } = await params;
  const paper = getJaePaper(slug);
  if (!paper || !paperSteps(paper).some((s) => s.id === step)) notFound();
  return <JaePaperView key={`${paper.slug}-${step}`} paper={paper} stepId={step} />;
}
