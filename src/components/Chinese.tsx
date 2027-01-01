"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { SHARED_ZH, ZhNotes } from "@/content/pre-zh";
import { saveChinese, useChinese } from "@/lib/pre-zh";

/** The Chinese notes to show, or null when there are none or the student turned them off. */
export const Notes = createContext<{ notes: ZhNotes; group?: { open: boolean; toggle: () => void } } | null>(null);

/** Endings (-s) and sound symbols (/s/), which must not be split at the end of a line. */
const WHOLE = /(-e?s\b|\/[^/\s]+\/)/;

type ZhProps = {
  /** The English to look up. */
  en?: string;
  /** The Chinese itself, for text that is written in the page. */
  zh?: string;
  /** Chinese to put before it. */
  lead?: string;
  /** In a group: this one has the button, and the rest of the group opens with it. */
  head?: boolean;
};

/** A heading and the text that goes with it: one 中 button, on the heading, opens the Chinese of both. */
export function ZhGroup({ children }: { children: ReactNode }) {
  const help = useContext(Notes);
  const [open, setOpen] = useState(false);
  return <Notes value={help && { ...help, group: { open, toggle: () => setOpen((o) => !o) } }}>{children}</Notes>;
}

function Tap({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button type="button" className="zhtap" aria-expanded={open} aria-label={open ? "Hide the Chinese" : "Show the Chinese"} onClick={onClick}>
      <span lang="zh-Hant-HK">中</span>
    </button>
  );
}

/** A card that is a link, or opens: a button can't go inside one, so the 中 button sits on top of its corner and opens all the Chinese in it. */
export function ZhCard({ as: Tag = "div", children }: { as?: "div" | "li"; children: ReactNode }) {
  return <ZhGroup><Tag className="zhcard">{children}<CardTap /></Tag></ZhGroup>;
}

function CardTap() {
  const group = useContext(Notes)?.group;
  return group ? <Tap open={group.open} onClick={group.toggle} /> : null;
}

/** The Chinese for a piece of English, behind a 中 button, so that students read the English first. Shows nothing if there is none, or on a page with no Chinese help. */
export function Zh({ en = "", zh, lead = "", head }: ZhProps) {
  const help = useContext(Notes);
  const [open, setOpen] = useState(false);
  const text = zh ?? help?.notes[en];
  if (!help || !text) return null;
  const { group } = help;
  const note = <Note zh={lead + text} />;
  if (group && !head) return group.open ? note : null;
  const on = group?.open ?? open;
  return <>{" "}<Tap open={on} onClick={group?.toggle ?? (() => setOpen((o) => !o))} />{on && note}</>;
}

function Note({ zh }: { zh: string }) {
  return <span className="zh" lang="zh-Hant-HK">{zh.split(WHOLE).map((t, i) => (i % 2 ? <span key={i} className="nb">{t}</span> : t))}</span>;
}

/** A shared instruction with its Chinese. */
export function Ins({ text }: { text: keyof typeof SHARED_ZH }) {
  return <p className="ins">{text}<Zh en={text} /></p>;
}

/** The title of a page, with the switch beside it. Put it in a group with the text under it. */
export function PageTitle({ children, ...zh }: { children: ReactNode } & ZhProps) {
  return (
    <div className="zhhead">
      <div><h1>{children}</h1><Zh {...zh} head /></div>
      <ChineseSwitch />
    </div>
  );
}

export function ChineseSwitch() {
  const on = useChinese();
  return (
    <button type="button" role="switch" aria-checked={on} aria-label="Chinese help" className="zhswitch" onClick={() => saveChinese(!on)}>
      <span lang="zh-Hant-HK">中文說明</span><i aria-hidden="true" />
    </button>
  );
}
