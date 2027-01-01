import Link from "next/link";
import { PageTitle, Zh, ZhCard, ZhGroup } from "@/components/Chinese";
import { PreStart } from "@/components/PreCheck";
import { PreLevelCards } from "@/components/PreIelts";
import { PRE_SKILLS, preSkillHref } from "@/lib/pre-ielts";

export const metadata = { title: "Pre-IELTS · Mr Seanie" };

export default function PreIeltsHome() {
  return (
    <div className="home clean">
      <section className="intro">
        <ZhGroup>
        <PageTitle zh="IELTS 預備課程">Pre-IELTS</PageTitle>
        <p>Build your English before you start IELTS: words, sounds, grammar and all four skills.<Zh zh="開始學習 IELTS 之前，先打好英文基礎：生字、發音、文法，以及聽、說、讀、寫四項技能。" /></p>
        </ZhGroup>
        <PreStart />
      </section>
      <section id="levels">
        <h2>All levels</h2><Zh zh="所有程度" />
        <PreLevelCards />
        <p className="note">Every level is open, so you can change at any time, and your progress is kept in each one. Ready for IELTS now? Go to the <Link href="/ielts">IELTS lessons</Link>.<Zh zh="所有程度都可以使用，隨時可以轉換，每個程度的進度都會保留。已經準備好學習 IELTS？請到 IELTS lessons。" /></p>
      </section>
      <section>
        <h2>Practise by skill</h2><Zh zh="按技能練習" />
        <div className="jtiles short">
          {PRE_SKILLS.map((s) => (
            <ZhCard key={s.id}><Link href={preSkillHref(s.id)} className="jtile">
              <span><b>{s.name}</b><Zh en={s.name} /></span>
              <span className="muted">{s.blurb}<Zh en={s.blurb} /></span>
            </Link></ZhCard>
          ))}
          <ZhCard><Link href="/pre-ielts/vocabulary" className="jtile">
            <span><b>Vocabulary</b><Zh zh="詞彙" /></span>
            <span className="muted">The words of every level in one place, with spelling practice.<Zh zh="集合每個程度的生字，並有拼寫練習。" /></span>
          </Link></ZhCard>
          <ZhCard><Link href="/pre-ielts/sound-chart" className="jtile">
            <span><b>Sound chart</b><Zh zh="發音表" /></span>
            <span className="muted">All 44 sounds of English, with words to tap and hear.<Zh zh="英文的全部 44 個音，按一下生字就能聆聽。" /></span>
          </Link></ZhCard>
        </div>
        <p className="note">Topics and task types follow the A2 Key for Schools and B1 Preliminary for Schools exams, and the Bridge units lead to the first IELTS lessons. All texts and questions are our own, and this site is not connected with Cambridge. There is no score here: it is for learning.<Zh zh="題目和題型參照 A2 Key for Schools 和 B1 Preliminary for Schools 考試，Bridge 單元則銜接 IELTS 最初的課堂。所有文章和題目都是我們自己編寫的，本網站與 Cambridge 沒有關係。這裏不設評分，只供學習。" /></p>
      </section>
    </div>
  );
}
