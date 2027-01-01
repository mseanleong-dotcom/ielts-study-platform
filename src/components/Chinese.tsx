"use client";

import { createContext, useContext, type ReactNode } from "react";
import { PRE_ZH, SHARED_ZH, type ZhNotes } from "@/content/pre-zh";
import { saveChinese, useChinese } from "@/lib/pre-zh";

/** The Chinese notes to show, or null when there are none or the student turned them off. */
const Notes = createContext<ZhNotes | null>(null);

/** Turns on Chinese help for one unit, if the unit has any. */
export function ChineseHelp({ slug, children }: { slug: string; children: ReactNode }) {
  const on = useChinese();
  return <Notes value={on && PRE_ZH[slug] ? { ...SHARED_ZH, ...PRE_ZH[slug] } : null}>{children}</Notes>;
}

/** Endings (-s) and sound symbols (/s/), which must not be split at the end of a line. */
const WHOLE = /(-e?s\b|\/[^/\s]+\/)/;

/** The Chinese for a piece of English, in small text under it. Shows nothing if there is none. */
export function Zh({ en }: { en: string }) {
  const zh = useContext(Notes)?.[en];
  return zh ? <span className="zh" lang="zh-Hant-HK">{zh.split(WHOLE).map((t, i) => (i % 2 ? <span key={i} className="nb">{t}</span> : t))}</span> : null;
}

/** A shared instruction with its Chinese. */
export function Ins({ text }: { text: keyof typeof SHARED_ZH }) {
  return <p className="ins">{text}<Zh en={text} /></p>;
}

export function ChineseSwitch({ slug }: { slug: string }) {
  const on = useChinese();
  if (!PRE_ZH[slug]) return null;
  return (
    <button type="button" role="switch" aria-checked={on} aria-label="Chinese help" className="zhswitch" onClick={() => saveChinese(!on)}>
      <span lang="zh-Hant-HK">中文說明</span><i aria-hidden="true" />
    </button>
  );
}
