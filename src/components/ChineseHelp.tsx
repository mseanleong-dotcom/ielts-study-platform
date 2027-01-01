"use client";

import type { ReactNode } from "react";
import { zhNotes } from "@/content/pre-zh";
import { useChinese } from "@/lib/pre-zh";
import { Notes } from "./Chinese";

/** Kept apart from Zh, so that IELTS pages, which share some components, don't load the Chinese.
 *
 * Turns on Chinese help for a page, with the notes of one unit if it is about a unit. */
export function ChineseHelp({ slug, children }: { slug?: string; children: ReactNode }) {
  const on = useChinese();
  return <Notes value={on ? { notes: zhNotes(slug) } : null}>{children}</Notes>;
}
