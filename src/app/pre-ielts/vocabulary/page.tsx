import Link from "next/link";
import { PageTitle, Zh, ZhGroup } from "@/components/Chinese";
import { PreVocabLevels } from "@/components/PreWords";

export const metadata = { title: "Vocabulary · Pre-IELTS · Mr Seanie" };

export default function PreVocabularyPage() {
  return (
    <div className="home">
      <section className="intro">
        <p className="crumb"><Link href="/pre-ielts">Pre-IELTS</Link></p>
        <ZhGroup>
        <PageTitle zh="詞彙">Vocabulary</PageTitle>
        <p>All the words from the units in one place, at your level. Listen to them, check that you know them, and practise spelling them.<Zh zh="集合各單元的生字，並按程度分類。聆聽生字，看看自己是否認識，並練習拼寫。" /></p>
        </ZhGroup>
      </section>
      <section>
        <h2>Choose your level</h2><Zh zh="選擇你的程度" />
        <PreVocabLevels />
        <p className="note">Not sure? <Link href="/pre-ielts/check">Find your level</Link> with a placement test. You can change level at any time.<Zh zh="不肯定？可以做分級測試，找出你的程度。你隨時可以轉換程度。" /></p>
      </section>
    </div>
  );
}
