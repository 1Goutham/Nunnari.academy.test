import Link from "next/link";
import Icon from "@/components/Icon";
import Art from "@/components/ui/Art";
import Until from "@/components/ui/Until";
import { programs, programPath, type ProgramKey } from "@/lib/programs";
import { batch } from "@/lib/aiEngineering";

/*
 * Our programs (home): individuals only, three cards in this order. AI Engineering is the large flagship
 * card with its batch strip; GenAI Essentials is where a newcomer starts; Advanced GenAI & Leadership is for
 * senior professionals. Each card has one button, "Enquire", which opens the callback form with that
 * program already chosen. College and company programs live in the band below (CollegesCompanies).
 */
const cards: { key: ProgramKey; label: string; facts: string[]; flagship?: boolean }[] = [
  { key: "regular", label: "Flagship", facts: ["12 weeks", "Instructor-led, live"], flagship: true },
  { key: "recorded", label: "Start here", facts: ["4 weeks", "Recorded, self-paced"] },
  { key: "premium", label: "For leaders", facts: ["8 weeks", "Senior professionals and C-suite"] },
];

export default function ProgramCards() {
  return (
    <div className="pcards">
      {cards.map((c, i) => {
        const p = programs[c.key];
        return (
          <article key={c.key} className={`pcard${c.flagship ? " pcard--flagship" : ""}`} data-reveal="" style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}>
            {c.flagship && <Art name={p.art} />}
            <div className="pcard__body">
              <span className="pcard__label">{c.label}</span>
              <h3><Link href={programPath(c.key)}>{p.name}</Link></h3>
              <p>{p.lead}</p>
              <ul className="pcard__facts">{c.facts.map((f) => <li key={f}>{f}</li>)}</ul>
              {c.flagship && (
                <p className="pcard__batch">
                  <span>Starts {batch.startsShort}</span><span>{batch.seats} seats</span>
                  <Until date={batch.earlyBirdEnds}><span>Early bird till {batch.earlyBirdUntilShort}</span></Until>
                </p>
              )}
              <div className="pcard__cta">
                <button className={`btn btn--lg ${c.flagship ? "btn--light" : "btn--ghost"}`} type="button" data-enquire={`Enquire: ${p.name}`}>Enquire <Icon name="arrow" className="i--arrow" /></button>
                <Link className="link" href={programPath(c.key)}>Program details <Icon name="arrow-ur" /></Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
