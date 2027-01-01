"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { PRE_ZH, SHARED_ZH, type ZhNotes } from "@/content/pre-zh";
import { saveChinese, useChinese } from "@/lib/pre-zh";

/** The Chinese notes to show, or null when there are none or the student turned them off. */
const Notes = createContext<{ notes: ZhNotes; tap: boolean } | null>(null);

/** Turns on Chinese help for one unit, if the unit has any. With tap, each note waits behind a 中 button, so students read the English first. */
export function ChineseHelp({ slug, tap, children }: { slug: string; tap: boolean; children: ReactNode }) {
  const on = useChinese();
  return <Notes value={on && PRE_ZH[slug] ? { notes: { ...SHARED_ZH, ...PRE_ZH[slug] }, tap } : null}>{children}</Notes>;
}

/** Endings (-s) and sound symbols (/s/), which must not be split at the end of a line. */
const WHOLE = /(-e?s\b|\/[^/\s]+\/)/;

/** The Chinese for a piece of English: in small text under it, or behind a 中 button. Shows nothing if there is none. */
export function Zh({ en }: { en: string }) {
  const help = useContext(Notes);
  const zh = help?.notes[en];
  if (!help || !zh) return null;
  return help.tap ? <TapNote key={en} zh={zh} /> : <Note zh={zh} />;
}

function TapNote({ zh }: { zh: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      {" "}
      <button type="button" className="zhtap" aria-expanded={open} aria-label={open ? "Hide the Chinese" : "Show the Chinese"} onClick={() => setOpen((o) => !o)}>
        <span lang="zh-Hant-HK">中</span>
      </button>
      {open && <Note zh={zh} />}
    </>
  );
}

function Note({ zh }: { zh: string }) {
  return <span className="zh" lang="zh-Hant-HK">{zh.split(WHOLE).map((t, i) => (i % 2 ? <span key={i} className="nb">{t}</span> : t))}</span>;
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
