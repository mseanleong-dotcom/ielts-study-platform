"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type Item = { href: string; label: string };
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
    { href: "/pre-ielts/practise/grammar", label: "Grammar" },
    { href: "/pre-ielts/practise/sounds", label: "Sounds" },
    { href: "/pre-ielts/sound-chart", label: "Sound chart" },
    { href: "/pre-ielts/grammar", label: "Grammar revision" },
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

/** The top bar: Home, three dropdown menus and My progress. On small screens it folds into one Menu button. */
export function SiteNav() {
  const path = usePathname() ?? "/";
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const ref = useRef<HTMLElement>(null);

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
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const close = () => {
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
          <li key={m.id} className={`dd ${open === m.id ? "open" : ""}`}>
            <button type="button" className={m.match(path) ? "on" : ""} aria-expanded={open === m.id} aria-controls={`menu-${m.id}`} onClick={() => setOpen((o) => (o === m.id ? null : m.id))}>
              {m.label}<span className="caret" aria-hidden>▾</span>
            </button>
            <ul id={`menu-${m.id}`} className="ddmenu">
              {m.items.map((it) => (
                <li key={it.href}>
                  <Link href={it.href} aria-current={path === it.href ? "page" : undefined} onClick={close}>{it.label}</Link>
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
