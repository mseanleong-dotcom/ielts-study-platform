"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent } from "react";

/** `also`: another address of the same page, so the item stays marked there. */
type Item = { href: string; label: string; also?: string };
type Menu = { id: string; label: string; items: Item[]; match: (path: string) => boolean };

const PRE_IELTS: Menu = {
  id: "pre-ielts",
  label: "Pre-IELTS",
  items: [
    { href: "/pre-ielts", label: "Pre-IELTS home" },
    { href: "/pre-ielts/check", label: "Find your level" },
    { href: "/pre-ielts/practise/listening", label: "Listening" },
    { href: "/pre-ielts/practise/reading", label: "Reading" },
    { href: "/pre-ielts/practise/speaking", label: "Speaking" },
    { href: "/pre-ielts/practise/writing", label: "Writing" },
    { href: "/pre-ielts/vocabulary", label: "Vocabulary" },
    { href: "/pre-ielts/grammar", label: "Grammar", also: "/pre-ielts/grammar/topics" },
    { href: "/pre-ielts/practise/sounds", label: "Sounds" },
    { href: "/pre-ielts/sound-chart", label: "Sound chart" },
  ],
  match: (p) => p.startsWith("/pre-ielts"),
};

const IELTS: Menu = {
  id: "ielts",
  label: "IELTS",
  items: [
    { href: "/ielts", label: "IELTS home" },
    { href: "/start", label: "Find your level" },
    { href: "/reading", label: "Reading" },
    { href: "/listening", label: "Listening" },
    { href: "/writing", label: "Writing" },
    { href: "/speaking", label: "Speaking" },
    { href: "/vocabulary", label: "Vocabulary" },
    { href: "/grammar", label: "Grammar" },
    { href: "/criteria", label: "Band criteria" },
  ],
  match: (p) => p !== "/" && !p.startsWith("/jae") && !p.startsWith("/pre-ielts") && !p.startsWith("/profile") && !p.startsWith("/login"),
};

const JAE: Menu = {
  id: "jae",
  label: "JAE",
  items: [
    { href: "/jae", label: "JAE home" },
    { href: "/jae/start", label: "Start here" },
    { href: "/jae/section/language", label: "Section 1: Language Use" },
    { href: "/jae/section/reading", label: "Section 2: Reading" },
    { href: "/jae/section/writing", label: "Section 3: Writing" },
    { href: "/jae/practice", label: "Practice papers" },
  ],
  match: (p) => p.startsWith("/jae"),
};

/** How long a list stays open after the mouse leaves it, so a small slip does not close it. */
const CLOSE_DELAY = 350;
/** With a list already open, how long the mouse must rest on another button before the lists swap (it may only be crossing it). */
const SWITCH_DELAY = 200;

/** The top bar: Home, three dropdown menus and My progress. On small screens it folds into one Menu button. */
export function SiteNav() {
  const path = usePathname() ?? "/";
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  /** The list the mouse opened by hovering: the first click on its button keeps it open instead of closing it. */
  const hovered = useRef<string | null>(null);

  /** Hover only applies to a mouse on the wide layout; touch and the folded phone menu use taps. */
  const canHover = (e: PointerEvent) => e.pointerType === "mouse" && window.matchMedia("(min-width:761px)").matches;

  function onEnter(e: PointerEvent, id: string) {
    if (!canHover(e)) return;
    clearTimeout(timer.current);
    if (open === id) return;
    const show = () => {
      hovered.current = id;
      setOpen(id);
    };
    if (open) timer.current = setTimeout(show, SWITCH_DELAY);
    else show();
  }

  function onLeave(e: PointerEvent) {
    if (!canHover(e)) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(null), CLOSE_DELAY);
  }

  function onButton(id: string) {
    clearTimeout(timer.current);
    const keep = open !== id || hovered.current === id;
    hovered.current = null;
    setOpen(keep ? id : null);
  }

  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const close = () => {
    clearTimeout(timer.current);
    setOpen(null);
    setMobile(false);
  };

  return (
    <nav ref={ref} className={`topnav ${mobile ? "show" : ""}`} aria-label="Main">
      <button type="button" className="menubtn" aria-expanded={mobile} aria-controls="topnav-list" onClick={() => setMobile((m) => !m)}>
        {mobile ? "Close" : "Menu"}
      </button>
      <ul id="topnav-list">
        <li><Link href="/" className={path === "/" ? "on" : ""} aria-current={path === "/" ? "page" : undefined} onClick={close}>Home</Link></li>
        {[PRE_IELTS, IELTS, JAE].map((m) => (
          <li key={m.id} className={`dd ${open === m.id ? "open" : ""}`} onPointerEnter={(e) => onEnter(e, m.id)} onPointerLeave={onLeave}>
            <button type="button" className={m.match(path) ? "on" : ""} aria-expanded={open === m.id} aria-controls={`menu-${m.id}`} onClick={() => onButton(m.id)}>
              {m.label}<span className="caret" aria-hidden>▾</span>
            </button>
            <ul id={`menu-${m.id}`} className="ddmenu">
              {m.items.map((it) => (
                <li key={it.href}>
                  <Link href={it.href} aria-current={path === it.href || path === it.also ? "page" : undefined} onClick={close}>{it.label}</Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
        <li><Link href="/profile" className={path.startsWith("/profile") ? "on" : ""} onClick={close}>My progress</Link></li>
      </ul>
    </nav>
  );
}
