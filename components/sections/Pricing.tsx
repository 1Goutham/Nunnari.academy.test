import Link from "next/link";
import { Fragment } from "react";
import Icon from "@/components/Icon";
import Until from "@/components/ui/Until";
import { programs, programPath, type ProgramKey } from "@/lib/programs";
import { batch } from "@/lib/aiEngineering";

/*
 * Pricing: three quiet cards (the recommended one in solid ink), price set large, three lines that set each
 * program apart; then one hairline comparison table, every feature on one row, the recommended column lit.
 * PLACEHOLDER PRICES for the preview (₹30,000 / ₹80,000 / ₹90,000); AI Engineering's early bird is read from
 * lib/aiEngineering.ts. The placement guarantee is on AI Engineering only, as in the Terms and Refund Policy.
 */
type Tier = { key: ProgramKey; amount: string; note: string; featured?: boolean; cta: string; highlights: string[] };
const tiers: Tier[] = [
  { key: "recorded", amount: "30,000", note: "Start here", cta: "Start learning",
    highlights: ["4 weeks · recorded, self-paced", "Online, at your own pace", "For school & college students"] },
  { key: "regular", amount: "80,000", note: "Most recommended", featured: true, cta: "Reserve my seat",
    highlights: ["12 weeks · live, instructor-led", "11 projects + a deployed capstone", "Placement guarantee"] },
  { key: "premium", amount: "90,000", note: "For leaders", cta: "Talk to an advisor",
    highlights: ["8 weeks · live, expert-led", "Online or offline", "Leadership & C‑suite track"] },
];

type Cell = string | boolean;
const groups: { title: string; rows: { label: string; v: [Cell, Cell, Cell] }[] }[] = [
  { title: "Program", rows: [
    { label: "Duration", v: ["4 weeks", "12 weeks", "8 weeks"] },
    { label: "Format", v: ["Recorded", "Live, instructor-led", "Live, expert-led"] },
    { label: "Mode", v: ["Online", "Online", "Online or offline"] },
    { label: "Language", v: ["English & Tamil", "English & Tamil", "English & Tamil"] },
    { label: "Best for", v: ["Students", "Early-career engineers", "Professionals & C‑suite"] },
  ] },
  { title: "Learning", rows: [
    { label: "Live classes", v: [false, true, true] },
    { label: "Hands-on projects", v: [true, "11 + capstone", true] },
    { label: "1 year of LMS access", v: [true, true, true] },
    { label: "Completion certificate", v: [true, true, true] },
  ] },
  { title: "Career & leadership", rows: [
    { label: "Career support", v: [false, true, false] },
    { label: "Placement guarantee", v: [false, true, false] },
    { label: "Leadership & C‑suite track", v: [false, false, true] },
  ] },
];

const CellView = ({ v }: { v: Cell }) =>
  v === true ? <><Icon name="check" className="cmp__yes" /><span className="sr-only">Included</span></>
  : v === false ? <><span className="cmp__no" aria-hidden="true" /><span className="sr-only">Not included</span></>
  : <span>{v}</span>;

export default function Pricing({ current }: { current?: ProgramKey }) {
  return (
    <>
      <div className="price">
        {tiers.map((t, i) => {
          const p = programs[t.key];
          return (
            <article key={t.key} className={`price__card${t.featured ? " price__card--ink" : ""}`} data-reveal="" style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}>
              <header className="price__head">
                <span className="price__note">{t.featured && <Icon name="star" />}{t.note}</span>
                {current === t.key && <span className="price__here">You are here</span>}
              </header>
              <h3>{p.name}</h3>
              <p className="price__amount"><span className="price__cur">₹</span><strong>{t.amount}</strong></p>
              <p className="price__sub">
                incl. GST
                {t.key === "regular" && <Until date={batch.earlyBirdEnds}><span className="price__eb">Early bird ₹{batch.earlyBird.replace(/^Rs\s*/, "")} till {batch.earlyBirdUntilShort}</span></Until>}
              </p>
              <ul className="price__hl">{t.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
              <div className="price__cta">
                <button className={`btn btn--lg btn--block ${t.featured ? "btn--light" : "btn--ghost"}`} type="button" data-enquire={`Enquire: ${p.name}`}>{t.cta} <Icon name="arrow" className="i--arrow" /></button>
                {current !== t.key ? <Link className="price__more" href={programPath(t.key)}>Program details <Icon name="arrow-ur" /></Link> : <span className="price__more" aria-hidden="true" />}
              </div>
            </article>
          );
        })}
      </div>

      <div className="cmp" data-reveal="">
        <table>
          <caption className="sr-only">Compare the three programs</caption>
          <thead>
            <tr>
              <th scope="col"><span className="sr-only">Feature</span></th>
              {tiers.map((t) => <th scope="col" key={t.key} className={t.featured ? "is-lit" : undefined}>{programs[t.key].name}<span>₹{t.amount}</span></th>)}
            </tr>
          </thead>
          <tbody>
            {groups.map((g) => (
              <Fragment key={g.title}>
                <tr className="cmp__group"><th scope="colgroup" colSpan={4}>{g.title}</th></tr>
                {g.rows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row">{r.label}</th>
                    {r.v.map((v, i) => <td key={i} className={tiers[i].featured ? "is-lit" : undefined}><CellView v={v} /></td>)}
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
