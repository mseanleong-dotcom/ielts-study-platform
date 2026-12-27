import Link from "next/link";
import { IELTS_START, preIeltsAverage } from "@/lib/placement";

/** Points a student whose bands are below the IELTS lessons to Pre-IELTS. Shows nothing for anyone else. */
export function PreIeltsSuggestion({ bands }: { bands: (number | undefined)[] }) {
  if (preIeltsAverage(bands) == null) return null;
  return (
    <div className="lvl-tips lvlmove pretip">
      <p>
        <b>We suggest Pre-IELTS first.</b> The IELTS lessons start at about band {IELTS_START}, and you are not there yet.
        Pre-IELTS builds the English you need, step by step. Find your level there, then come back to IELTS. The IELTS
        lessons stay open if you want to look at them.
      </p>
      <p><Link className="btn primary" href="/pre-ielts/check">Find my Pre-IELTS level</Link></p>
    </div>
  );
}
