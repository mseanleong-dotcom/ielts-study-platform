import Link from "next/link";

/** The big way back to a placement test, on the home page banners. */
export function FindLevelButton({ href }: { href: string }) {
  return (
    <div className="findlevel">
      <Link className="btn" href={href}><span><b>Find your level</b> with the placement test</span></Link>
    </div>
  );
}
