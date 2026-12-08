import Link from "next/link";
import { Fragment } from "react";
import Icon from "@/components/Icon";
import Until from "@/components/ui/Until";
import { programs, programPath, type ProgramKey } from "@/lib/programs";
import { batch } from "@/lib/aiEngineering";

/*
 * Pricing: three cards (price and the three things that set each program apart), then one comparison
 * table where every feature sits on a single aligned row, grouped, with the recommended column lit.
 * PLACEHOLDER PRICES for the preview (₹30,000 / ₹80,000 / ₹90,000); AI Engineering's early bird is read
 * from lib/aiEngineering.ts so it never disagrees with its page. The placement guarantee is on AI
 * Engineering only, as in the Terms and the Refund Policy.
 */
type Tier = { key: ProgramKey; price: string; note: string; badge?: string; featured?: boolean; cta: string; highlights: string[] };
const tiers: Tier[] = [
  { key: "recorded", price: "₹30,000", note: "Start here", cta: "Start learning",
    highlights: ["4 weeks, recorded and self-paced", "Learn online, at your own pace", "For school & college students"] },
  { key: "regular", price: "₹80,000", note: "Flagship", badge: "Most recommended", featured: true, cta: "Reserve my seat",
    highlights: ["12 weeks, live and instructor-led", "11 projects + a deployed capstone", "Placement guarantee"] },
  { key: "premium", price: "₹90,000", note: "For leaders", cta: "Talk to an advisor",
    highlights: ["8 weeks, live and expert-led", "Online or offline", "Leadership & C‑suite track"] },
];

// the comparison: a string is shown as the value, true / false as a tick or a dash
type Cell = string | boolean;
const groups: { title: string; rows: { label: string; v: [Cell, Cell, Cell] }[] }[] = [
  { title: "Program", rows: [
    { label: "Duration", v: ["4 weeks", "12 weeks", "8 weeks"] },
    { label: "Format", v: ["Recorded, self-paced", "Live, instructor-led", "Live, expert-led"] },
    { label: "Mode", v: ["Online", "Online", "Online or offline"] },
    { label: "Language", v: ["English & Tamil", "English & Tamil", "English & Tamil"] },
    { label: "Best for", v: ["School & college students", "Graduates & early-career engineers", "Experienced professionals & C‑suite"] },
  ] },
  { title: "Learning", rows: [
    { label: "Live classes", v: [false, true, true] },
    { label: "Hands-on projects", v: [true, "11 projects + capstone", true] },
    { label: "1 year of LMS access", v: [true, true, true] },
    { label: "Completion certificate", v: [true, true, true] },
  ] },
  { title: "Career", rows: [
    { label: "Career support", v: [false, true, false] },
    { label: "Placement guarantee", v: [false, true, false] },
  ] },
  { title: "Leadership", rows: [
    { label: "Leadership & C‑suite track", v: [false, false, true] },
  ] },
];

const CellView = ({ v }: { v: Cell }) =>
  v === true ? <><Icon name="check" className="cmp__yes" /><span className="sr-only">Included</span></>
  : v === false ? <><span className="cmp__no" aria-hidden="true">—</span><span className="sr-only">Not included</span></>
  : <span className="cmp__val">{v}</span>;

export default function Pricing({ current }: { current?: ProgramKey }) {
  return (
    <>
      <div className="price">
        {tiers.map((t, i) => {
          const p = programs[t.key];
          return (
            <article key={t.key} className={`price__tier${t.featured ? " price__tier--featured" : ""}`} data-reveal="" style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}>
              {t.badge && <p className="price__badge"><Icon name="zap" />{t.badge}</p>}
              <div className="price__card">
                <p className="price__note">{t.note}{current === t.key && <span className="price__here">This program</span>}</p>
                <h3>{p.name}</h3>
                <p className="price__amount"><strong>{t.price}</strong><span>incl. GST</span></p>
                <p className="price__eb">
                  {t.key === "regular" ? <Until date={batch.earlyBirdEnds}>Early bird <b>₹{batch.earlyBird.replace(/^Rs\s*/, "")}</b> till {batch.earlyBirdUntilShort}</Until> : " "}
                </p>
                <ul className="price__hl">{t.highlights.map((h) => <li key={h}><Icon name={h === "Placement guarantee" ? "shield" : "check"} />{h}</li>)}</ul>
                <button className={`btn btn--lg btn--block ${t.featured ? "btn--primary" : "btn--ghost"}`} type="button" data-enquire={`Enquire: ${p.name}`}>{t.cta} <Icon name="arrow" className="i--arrow" /></button>
                {current !== t.key ? <Link className="link price__more" href={programPath(t.key)}>Program details <Icon name="arrow-ur" /></Link> : <span className="price__more" aria-hidden="true" />}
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
              <th scope="col"><span className="cmp__corner">Compare</span></th>
              {tiers.map((t) => (
                <th scope="col" key={t.key} className={t.featured ? "is-featured" : undefined}>
                  <b>{programs[t.key].name}</b><span>{t.price}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {groups.map((g) => (
              <Fragment key={g.title}>
                <tr className="cmp__group"><th scope="colgroup" colSpan={4}>{g.title}</th></tr>
                {g.rows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row">{r.label}</th>
                    {r.v.map((v, i) => <td key={i} className={tiers[i].featured ? "is-featured" : undefined}><CellView v={v} /></td>)}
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
