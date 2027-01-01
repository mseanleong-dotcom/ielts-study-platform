import Link from "next/link";
import { PageTitle, Zh, ZhGroup } from "@/components/Chinese";
import { SoundChart } from "@/components/PreIelts";

export const metadata = { title: "Sound chart · Pre-IELTS · Mr Seanie" };

export default function SoundChartPage() {
  return (
    <div className="home">
      <section className="intro">
        <p className="crumb"><Link href="/pre-ielts">Pre-IELTS</Link></p>
        <ZhGroup>
        <PageTitle zh="英文的發音">The sounds of English</PageTitle>
        <p>
          English has 26 letters but 44 sounds, so one sound can have several spellings. Tap a word to hear it. The yellow letters
          make the sound.
          <Zh zh="英文有 26 個字母，卻有 44 個音，所以一個音可以有幾種拼法。按一下生字就能聆聽，黃色的字母就是發出這個音的部分。" />
        </p>
        <p>These are common spellings, not every one. The sounds are British English.<Zh zh="這裏列出常見的拼法，不是全部。發音以英式英文為準。" /></p>
        </ZhGroup>
      </section>
      <SoundChart />
    </div>
  );
}
