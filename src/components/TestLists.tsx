import Link from "next/link";
import { FULL_TESTS } from "@/content/full-tests";
import { LISTENING_TESTS } from "@/content/listening-tests";
import { READING_TESTS } from "@/content/tests";

type Item = { id: string; title: string; subtitle: string; meta: string; href: string };

function TestList({ items }: { items: Item[] }) {
  return (
    <ul className="tests">
      {items.map((t) => (
        <li key={t.id}>
          <div>
            <span className="nm">{t.title}</span>
            <span className="st">{t.subtitle} · {t.meta}</span>
          </div>
          <Link className="btn primary" href={t.href}>Start</Link>
        </li>
      ))}
    </ul>
  );
}

export function ReadingPracticeList() {
  return <TestList items={READING_TESTS.map((t) => ({ ...t, meta: `${t.durationMin} minutes`, href: `/test/${t.id}` }))} />;
}

export function FullReadingList() {
  return <TestList items={FULL_TESTS.map((t) => ({ ...t, meta: `${t.durationMin} minutes`, href: `/test/${t.id}` }))} />;
}

export function ListeningTestList() {
  return <TestList items={LISTENING_TESTS.map((t) => ({ ...t, meta: `about ${t.audioMin} minutes`, href: `/listening/${t.id}` }))} />;
}
