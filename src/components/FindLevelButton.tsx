import Link from "next/link";

/** The big way back to a placement test, beside the main button on the home pages. */
export function FindLevelButton({ href }: { href: string }) {
  return (
    <Link className="btn findlevel" href={href}><span><b>Find your level</b> with a placement test</span></Link>
  );
}
