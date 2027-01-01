import Link from "next/link";
import { PageTitle, Zh, ZhGroup } from "@/components/Chinese";
import { PreCheck } from "@/components/PreCheck";

export const metadata = { title: "Placement test: Find your level · Pre-IELTS · Mr Seanie" };

export default function PreCheckPage() {
  return (
    <div className="home">
      <section className="intro">
        <p className="crumb"><Link href="/pre-ielts">Pre-IELTS</Link></p>
        <ZhGroup>
        <PageTitle zh="分級測試：找出你的程度">Placement test: Find your level</PageTitle>
        <p>Answer 20 questions on grammar, words, reading and listening, and we show you which unit to start with. It takes about 10 minutes. Don&apos;t guess. If you don&apos;t know, choose &quot;I&apos;m not sure&quot;.<Zh zh="回答 20 條關於文法、生字、閱讀和聆聽的問題，我們會告訴你從哪個單元開始。大約需要 10 分鐘。不要猜答案，不懂就選「I'm not sure」。" /></p>
        <p className="note">There is no time limit. You can also skip this and <Link href="/pre-ielts">choose a level yourself</Link>.<Zh zh="沒有時間限制。你也可以不做測試，自己選擇程度。" /></p>
        </ZhGroup>
      </section>
      <PreCheck />
    </div>
  );
}
