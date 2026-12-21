import Link from "next/link";
import { GrammarBandList, GrammarFocus, JaeGrammarMap } from "@/components/Grammar";
import { GRAMMAR_BANDS, GRAMMAR_LADDERS, GRAMMAR_LEVELS, GRAMMAR_TRAPS } from "@/content/grammar";

export const metadata = { title: "Grammar · IELTS Academic Prep" };

const BAND_CLASS = { 5: "b5", 6: "b6", 7: "b7", 8: "b8", 9: "b9" } as const;

export default function GrammarHome() {
  return (
    <div className="home">
      <section className="intro">
        <h1>Grammar: structures that lift your Grammatical Range and Accuracy band</h1>
        <p>
          Grammatical Range and Accuracy is a quarter of your Writing and Speaking band. The structures below are grouped by the band
          they help you reach, from accurate Band 5 basics to the formal structures of Band 9. Each one has its form, examples and a
          common mistake, and each band ends with a quick quiz. Band 6 is the baseline target.
        </p>
        <GrammarFocus />
      </section>

      <section>
        <h2>What examiners look for</h2>
        <div className="crit4">
          {GRAMMAR_LEVELS.map((l) => (
            <div key={l.band}><b>Band {l.band}</b><span>{l.blurb}</span></div>
          ))}
        </div>
        <p className="note">
          A summary in our own words. <Link href="/criteria#writing">See the full band criteria</Link>.
        </p>
      </section>

      <section>
        <h2>Bands</h2>
        <p className="muted">Start one band above where you are now. Range only counts when it is accurate, so make sure the band below feels easy.</p>
        <GrammarBandList />
      </section>

      <section>
        <h2>One idea, five bands</h2>
        <p className="ins">The same idea written with the grammar of each band. The words stay simple: the structure is what changes.</p>
        {GRAMMAR_LADDERS.map((g) => (
          <div className="ladder" key={g.idea}>
            <p className="orig"><span className="vtag">Idea</span>{g.idea}</p>
            {GRAMMAR_BANDS.map((b) => (
              <p key={b}><span className={`vtag ${BAND_CLASS[b]}`}>Band {b}</span>{g.versions[b]}</p>
            ))}
            <p className="how">{g.how}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>Habits that hold your band down</h2>
        <ul className="tips">{GRAMMAR_TRAPS.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>

      <section id="jae">
        <h2>Preparing for JAE English?</h2>
        <p className="muted">
          Section 1 (Language Use) of the JAE English paper tests many of the same structures. These are the ones each part tests most.
          JAE practice on this site has no score.
        </p>
        <JaeGrammarMap />
      </section>
    </div>
  );
}
