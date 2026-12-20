import { notFound } from "next/navigation";
import { JaeUnitView } from "@/components/Jae";
import { getJaeUnit, JAE_UNITS } from "@/content/jae";

export function generateStaticParams() {
  return JAE_UNITS.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: PageProps<"/jae/[slug]">) {
  const { slug } = await params;
  return { title: `${getJaeUnit(slug)?.name ?? "JAE English"} · JAE English · IELTS Academic Prep` };
}

export default async function JaeUnitPage({ params }: PageProps<"/jae/[slug]">) {
  const { slug } = await params;
  const unit = getJaeUnit(slug);
  if (!unit) notFound();
  const next = JAE_UNITS[JAE_UNITS.indexOf(unit) + 1];
  return <JaeUnitView key={unit.slug} unit={unit} next={next} />;
}
