import Link from "next/link";
import { SoundChart } from "@/components/PreIelts";

export const metadata = { title: "Sound chart · Pre-IELTS · Mr Seanie" };

export default function SoundChartPage() {
  return (
    <div className="home">
      <section className="intro">
        <p className="crumb"><Link href="/pre-ielts">Pre-IELTS</Link></p>
        <h1>The sounds of English</h1>
        <p>
          English has 26 letters but 44 sounds, so one sound can have several spellings. Tap a word to hear it. The yellow letters
          make the sound.
        </p>
        <p>These are common spellings, not every one. The sounds are British English.</p>
      </section>
      <SoundChart />
    </div>
  );
}
