import { notFound } from "next/navigation";
import { TemplateLevelView } from "@/components/Templates";
import { getTemplateLevel, TEMPLATE_LEVELS } from "@/content/templates";

export function generateStaticParams() {
  return TEMPLATE_LEVELS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/writing/templates/[slug]">) {
  const { slug } = await params;
  const level = getTemplateLevel(slug);
  return { title: `${level ? `Band ${level.band}` : "Paragraph templates"} · Paragraph templates · IELTS Academic Prep` };
}

export default async function TemplateLevelPage({ params }: PageProps<"/writing/templates/[slug]">) {
  const { slug } = await params;
  const level = getTemplateLevel(slug);
  if (!level) notFound();
  return <TemplateLevelView key={level.slug} level={level} />;
}
