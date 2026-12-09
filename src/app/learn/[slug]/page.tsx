import { notFound } from "next/navigation";
import { LessonView } from "@/components/LessonView";
import { getLesson, LESSONS } from "@/content/lessons";

export function generateStaticParams() {
  return LESSONS.map((l) => ({ slug: l.slug }));
}

export default async function LessonPage({ params }: PageProps<"/learn/[slug]">) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();
  const i = LESSONS.indexOf(lesson);
  const next = LESSONS[(i + 1) % LESSONS.length];
  return <LessonView key={lesson.slug} lesson={lesson} next={next} />;
}
