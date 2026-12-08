import Link from "next/link";
import Icon from "@/components/Icon";
import Until from "@/components/ui/Until";
import { programs, programPath, type ProgramKey } from "@/lib/programs";
import { batch } from "@/lib/aiEngineering";

/*
 * Pricing: the three programs side by side, one shared list so the differences read at a glance.
 * PLACEHOLDER PRICES for the preview (₹30,000 / ₹80,000 / ₹90,000); AI Engineering's fee and early bird
 * come from lib/aiEngineering.ts so they never disagree with its page. The placement guarantee is on
 * AI Engineering only, as in the Terms and the Refund Policy.
 */
type Tier = { key: ProgramKey; price: string; note: string; badge?: string; featured?: boolean; cta: string };
const tiers: Tier[] = [
  { key: "recorded", price: "₹30,000", note: "Start here", cta: "Start learning" },
  { key: "regular", price: "₹80,000", note: "Flagship", badge: "Most recommended", featured: true, cta: "Reserve my seat" },
  { key: "premium", price: "₹90,000", note: "For leaders", cta: "Talk to an advisor" },
];

// one row per line in the list; a string is shown as the value, true / false as a tick or a cross
type Row = { label: string; v: [string | boolean, string | boolean, string | boolean] };
const rows: Row[] = [
  { label: "Duration", v: ["4 weeks", "12 weeks", "8 weeks"] },
  { label: "Format", v: ["Recorded, self-paced", "Live, instructor-led", "Live, expert-led"] },
  { label: "Mode", v: ["Online", "Online", "Online or offline"] },
  { label: "Taught in English & Tamil", v: [true, true, true] },
  { label: "1 year of LMS access", v: [true, true, true] },
  { label: "Completion certificate", v: [true, true, true] },
  { label: "Hands-on projects", v: [true, "11 projects + a deployed capstone", true] },
  { label: "Live classes", v: [false, true, true] },
  { label: "Career support", v: [false, true, false] },
  { label: "Placement guarantee", v: [false, true, false] },
  { label: "Leadership & C-suite track", v: [false, false, true] },
];

export default function Pricing({ current }: { current?: ProgramKey }) {
  return (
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
              {t.key === "regular" && (
                <Until date={batch.earlyBirdEnds}><p className="price__eb">Early bird <b>₹{batch.earlyBird.replace(/^Rs\s*/, "")}</b> till {batch.earlyBirdUntilShort}</p></Until>
              )}
              {t.key === "regular" && <p className="price__guarantee"><Icon name="shield" />Placement guarantee</p>}
              <p className="price__lead">{p.lead}</p>
              <button className={`btn btn--lg btn--block ${t.featured ? "btn--primary" : "btn--ghost"}`} type="button" data-enquire={`Enquire: ${p.name}`}>{t.cta} <Icon name="arrow" className="i--arrow" /></button>
              <ul className="price__list">
                {rows.map((r) => {
                  const v = r.v[i];
                  return (
                    <li key={r.label} className={v === false ? "is-off" : undefined}>
                      <Icon name={v === false ? "close" : "check"} />
                      <span>{r.label}{typeof v === "string" && <em>{v}</em>}</span>
                      {v === false && <span className="sr-only"> (not included)</span>}
                    </li>
                  );
                })}
              </ul>
              {current !== t.key && <Link className="link price__more" href={programPath(t.key)}>Program details <Icon name="arrow-ur" /></Link>}
            </div>
          </article>
        );
      })}
    </div>
  );
}
