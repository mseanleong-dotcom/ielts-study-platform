import { notFound } from "next/navigation";
import { PreUnitStepView } from "@/components/PreIelts";
import { getPreUnit, PRE_UNITS } from "@/content/pre-ielts";

export function generateStaticParams() {
  return PRE_UNITS.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: PageProps<"/pre-ielts/[slug]">) {
  const { slug } = await params;
  return { title: `${getPreUnit(slug)?.name ?? "Unit"} · Pre-IELTS · Mr Seanie` };
}

export default async function PreUnitPage({ params }: PageProps<"/pre-ielts/[slug]">) {
  const { slug } = await params;
  const unit = getPreUnit(slug);
  if (!unit) notFound();
  return <PreUnitStepView key={unit.slug} unit={unit} stepId="words" />;
}
