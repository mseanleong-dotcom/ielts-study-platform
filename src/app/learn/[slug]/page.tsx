import { notFound } from "next/navigation";
import { LessonView } from "@/components/LessonView";
import { ALL_LESSONS, getLesson, lessonsFor } from "@/content/lessons";

export function generateStaticParams() {
  return ALL_LESSONS.map((l) => ({ slug: l.slug }));
}

export default async function LessonPage({ params }: PageProps<"/learn/[slug]">) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();
  const path = lessonsFor(lesson.skill ?? "reading");
  const i = path.indexOf(lesson);
  const next = path[(i + 1) % path.length];
  return <LessonView key={lesson.slug} lesson={lesson} next={next} />;
}
