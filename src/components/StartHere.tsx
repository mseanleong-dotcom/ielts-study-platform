import Link from "next/link";
import type { ReactNode } from "react";

type Choice = { title: string; text: string; href: string; action: string };

/** The top of a home page for a new student: two equal ways to begin. */
export function StartChoice({ test, choose }: { test: Choice; choose: Choice }) {
  const card = (c: Choice, main: boolean) => (
    <div className="startcard">
      <h2 className="sm">{c.title}</h2>
      <p>{c.text}</p>
      <Link className={`btn ${main ? "go" : "primary"}`} href={c.href}>{c.action}</Link>
    </div>
  );
  return (
    <div className="startchoice">
      {card(test, true)}
      <span className="startor">or</span>
      {card(choose, false)}
    </div>
  );
}

type Props = {
  label: string;
  title: string;
  /** How far along the student is, from 0 to 1. */
  bar?: number;
  /** A target to mark on the bar, from 0 to 1. */
  mark?: number;
  text?: ReactNode;
  href: string;
  action: string;
  /** The placement test: a quieter button under the main one. */
  test: { href: string; label: string };
  /** Small links under the card. */
  children?: ReactNode;
};

/** The top of a home page for a student with a level: where they are, and one button for what comes next. */
export function StartCard({ label, title, bar, mark, text, href, action, test, children }: Props) {
  return (
    <div>
      <div className="startcard one">
        <div>
          <span className="startlabel">{label}</span>
          <h2 className="sm">{title}</h2>
          {bar != null && (
            <span className="startbar" aria-hidden="true">
              <i style={{ width: `${bar * 100}%` }} />
              {mark != null && <b style={{ left: `${mark * 100}%` }} />}
            </span>
          )}
          {text && <p>{text}</p>}
        </div>
        <div className="startbtns">
          <Link className="btn go" href={href}>{action}</Link>
          <Link className="btn again" href={test.href}>{test.label}</Link>
        </div>
      </div>
      {children && <div className="startfoot">{children}</div>}
    </div>
  );
}
