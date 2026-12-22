import { notFound } from "next/navigation";
import { PreUnitStepView } from "@/components/PreIelts";
import { getPreUnit, PRE_UNITS } from "@/content/pre-ielts";
import { preSteps } from "@/lib/pre-ielts";

const laterSteps = (unit: (typeof PRE_UNITS)[number]) => preSteps(unit).filter((s) => s.id !== "words");

export function generateStaticParams() {
  return PRE_UNITS.flatMap((u) => laterSteps(u).map((s) => ({ slug: u.slug, step: s.id })));
}

export async function generateMetadata({ params }: PageProps<"/pre-ielts/[slug]/[step]">) {
  const { slug, step } = await params;
  const unit = getPreUnit(slug);
  const name = unit && preSteps(unit).find((s) => s.id === step)?.name;
  return { title: `${name ?? "Practice"} · ${unit?.name ?? "Unit"} · Pre-IELTS · Mr Seanie` };
}

export default async function PreUnitStepPage({ params }: PageProps<"/pre-ielts/[slug]/[step]">) {
  const { slug, step } = await params;
  const unit = getPreUnit(slug);
  if (!unit || !laterSteps(unit).some((s) => s.id === step)) notFound();
  return <PreUnitStepView key={`${unit.slug}-${step}`} unit={unit} stepId={step} />;
}
