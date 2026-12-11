import { notFound } from "next/navigation";
import { SpeakingLessonView } from "@/components/SpeakingLessonView";
import { getSpeakingLesson, SPEAKING_LESSONS } from "@/content/speaking";

export function generateStaticParams() {
  return SPEAKING_LESSONS.map((l) => ({ slug: l.slug }));
}

export default async function SpeakingLessonPage({ params }: PageProps<"/speaking/learn/[slug]">) {
  const { slug } = await params;
  const lesson = getSpeakingLesson(slug);
  if (!lesson) notFound();
  const i = SPEAKING_LESSONS.indexOf(lesson);
  const next = SPEAKING_LESSONS[(i + 1) % SPEAKING_LESSONS.length];
  return <SpeakingLessonView key={lesson.slug} lesson={lesson} next={next} />;
}
