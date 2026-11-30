"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import { partners } from "@/lib/partners";
import Marquee from "@/components/ui/Marquee";

type Logo = { src: string; name: string };

// the companies we work with (the Nunnari Labs client strip, in their own colours)
const companies: Logo[] = [
  ["landcom", "Landcom"], ["arb", "ARB Corporation"], ["martin-group", "Martin Group"], ["forge", "Forge Innovation & Ventures"], ["scaler", "Scaler"],
  ["icliniq", "iCliniq"], ["saasant", "Saasant"], ["2bfound", "2B Found"], ["tristha", "Tristha Global"], ["hearsight", "HearSight"],
].map(([f, name]) => ({ src: `/assets/clients/${f}.webp`, name }));

const groups = [
  { id: "institutions", label: "Institutions", logos: partners.institutions.logos.filter((l): l is Logo => !!l.src), count: "85+", note: "universities & colleges", wide: false },
  { id: "companies", label: "Companies", logos: companies, count: "25+", note: "corporate & government organisations", wide: true },
] as const;
type GroupId = (typeof groups)[number]["id"];

/** Trusted by: two tabs (institutions, companies), each a slow scrolling strip of logos. Arrow keys switch tabs. */
export default function TrustedBy() {
  const [on, setOn] = useState<GroupId>("institutions");
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = groups[(groups.findIndex((g) => g.id === on) + 1) % groups.length].id;
    setOn(next);
    document.getElementById(`trust-tab-${next}`)?.focus();
  };

  return (
    <div className="trust">
      <div className="trust__tabs" role="tablist" aria-label="Trusted by" onKeyDown={onKey}>
        {groups.map((g) => (
          <button key={g.id} id={`trust-tab-${g.id}`} type="button" role="tab" aria-selected={on === g.id} aria-controls={`trust-panel-${g.id}`}
            tabIndex={on === g.id ? 0 : -1} className="trust__tab" onClick={() => setOn(g.id)}>
            {g.label}
          </button>
        ))}
      </div>
      {groups.map((g) => (
        <div key={g.id} id={`trust-panel-${g.id}`} role="tabpanel" aria-labelledby={`trust-tab-${g.id}`} hidden={on !== g.id} className="trust__panel">
          {/* a slow continuous strip (pauses on hover; still under reduced motion) */}
          <Marquee duration={g.wide ? 40 : 34} className={`trust__strip${g.wide ? " trust__strip--wide" : ""}`}>
            {g.logos.map((l) => (
              <span key={l.name} className="trust__tile">
                <Image src={l.src} alt={l.name} width={g.wide ? 600 : 360} height={g.wide ? 200 : 360} sizes={g.wide ? "180px" : "120px"} />
              </span>
            ))}
          </Marquee>
          <p className="trust__note"><strong>{g.count}</strong> {g.note} work with us.</p>
        </div>
      ))}
    </div>
  );
}
