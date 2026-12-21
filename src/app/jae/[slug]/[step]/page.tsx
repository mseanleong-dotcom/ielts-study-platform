import { notFound } from "next/navigation";
import { JaeUnitStepView } from "@/components/Jae";
import { getJaeUnit, JAE_UNITS } from "@/content/jae";
import { unitSteps } from "@/lib/jae-steps";

export function generateStaticParams() {
  return JAE_UNITS.flatMap((u) => unitSteps(u).filter((s) => s.kind !== "learn").map((s) => ({ slug: u.slug, step: s.id })));
}

export async function generateMetadata({ params }: PageProps<"/jae/[slug]/[step]">) {
  const { slug, step } = await params;
  const unit = getJaeUnit(slug);
  const name = unit && unitSteps(unit).find((s) => s.id === step)?.name;
  return { title: `${name ?? "Practice"} · ${unit?.name ?? "JAE English"} · JAE English · IELTS Academic Prep` };
}

export default async function JaeUnitStepPage({ params }: PageProps<"/jae/[slug]/[step]">) {
  const { slug, step } = await params;
  const unit = getJaeUnit(slug);
  if (!unit || !unitSteps(unit).some((s) => s.id === step && s.kind !== "learn")) notFound();
  return <JaeUnitStepView key={`${unit.slug}-${step}`} unit={unit} stepId={step} />;
}
