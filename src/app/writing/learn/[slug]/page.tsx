import { notFound } from "next/navigation";
import { WritingLessonView } from "@/components/WritingLessonView";
import { getWritingLesson, WRITING_LESSONS } from "@/content/writing/lessons";

export function generateStaticParams() {
  return WRITING_LESSONS.map((l) => ({ slug: l.slug }));
}

export default async function WritingLessonPage({ params }: PageProps<"/writing/learn/[slug]">) {
  const { slug } = await params;
  const lesson = getWritingLesson(slug);
  if (!lesson) notFound();
  const i = WRITING_LESSONS.indexOf(lesson);
  const next = WRITING_LESSONS[(i + 1) % WRITING_LESSONS.length];
  return <WritingLessonView key={lesson.slug} lesson={lesson} next={next} />;
}
