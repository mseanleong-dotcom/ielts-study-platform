import Link from "next/link";
import { VocabParts } from "@/components/WordSets";
import { VocabFocus, VocabTopicList } from "@/components/Vocabulary";
import { PARAPHRASE_METHODS, VOCAB_BAND_INFO, VOCAB_BANDS, VOCAB_TRAPS } from "@/content/vocabulary";

export const metadata = { title: "Vocabulary · Mr Seanie" };

export default function VocabularyHome() {
  return (
    <div className="home">
      <section className="intro">
        <h1>Vocabulary: words that lift your Lexical Resource band</h1>
        <p>
          Lexical Resource is a quarter of your Writing and Speaking band. Each topic below shows the everyday Band 5 and plain Band 6
          words most students use beside their Band 7, 8 and 9 upgrades, the collocations examiners expect, and how to paraphrase a task sentence at each band.
          Band 6 is the baseline target. Finish each topic with a quick quiz.
        </p>
        <VocabFocus />
      </section>

      <section>
        <h2>What examiners look for</h2>
        <div className="crit4">
          {VOCAB_BANDS.map((b) => (
            <div key={b}><b>{VOCAB_BAND_INFO[b].name}</b><span>{VOCAB_BAND_INFO[b].blurb}</span></div>
          ))}
        </div>
        <p className="note">
          A summary in our own words. <Link href="/criteria#writing">See the full band criteria</Link>.
        </p>
      </section>

      <section>
        <h2>Topics</h2>
        <p className="muted">Choose a topic to learn useful words and phrases for all four papers. Describing trends and data is especially useful for Writing Task 1.</p>
        <VocabTopicList />
      </section>

      <section>
        <h2>Words for every topic</h2>
        <p className="muted">Academic words help in all four papers. Spelling practice is for Listening, where a misspelt answer loses the mark.</p>
        <VocabParts />
      </section>

      <section>
        <h2>Four ways to paraphrase</h2>
        <div className="crit4 two">
          {PARAPHRASE_METHODS.map((m) => (
            <div key={m.name}>
              <b>{m.name}</b>
              <span>{m.text}</span>
              <span><del>{m.from}</del></span>
              <span><ins>{m.to}</ins></span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Habits that hold your band down</h2>
        <ul className="tips">{VOCAB_TRAPS.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>
    </div>
  );
}
