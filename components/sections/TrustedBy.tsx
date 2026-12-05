"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import { partners } from "@/lib/partners";
import Marquee from "@/components/ui/Marquee";
import { Head } from "@/components/ui/Blocks";

type Logo = { src: string; name: string; label?: string };

// official colour logos, from each company's own website (dark-background versions have their white lettering
// darkened for the white tiles); the rest use the single-colour artwork until colour versions are supplied
const COLOR: Record<string, string> = {
  landcom: "/assets/clients/color/landcom.webp", arb: "/assets/clients/color/arb.svg", forge: "/assets/clients/color/forge-v2.webp",
  scaler: "/assets/clients/color/scaler.svg", icliniq: "/assets/clients/color/icliniq.svg", tristha: "/assets/clients/color/tristha.svg",
};

// the companies we work with (the Nunnari Labs client strip)
const companies: Logo[] = [
  ["landcom", "Landcom"], ["arb", "ARB Corporation"], ["martin-group", "Martin Group"], ["forge", "Forge Innovation & Ventures"], ["scaler", "Scaler"],
  ["icliniq", "iCliniq"], ["saasant", "Saasant"], ["2bfound", "2B Found"], ["tristha", "Tristha Global"], ["hearsight", "HearSight"],
].map(([f, name]) => ({ src: COLOR[f] ?? `/assets/clients/${f}.webp`, name }));

// technology partners; a mark-only logo carries its name beside it (label)
// (each is a platform the programs teach with; see the tools lists in lib/programs.ts)
const tech: Logo[] = [
  { src: "/assets/tech/aws.svg", name: "Amazon Web Services" },
  { src: "/assets/tech/anthropic.svg", name: "Anthropic", label: "Anthropic" },
  { src: "/assets/tech/google.svg", name: "Google", label: "Google" },
  { src: "/assets/tech/huggingface.svg", name: "Hugging Face", label: "Hugging Face" },
  { src: "/assets/tech/langchain.svg", name: "LangChain", label: "LangChain" },
  { src: "/assets/tech/mistralai.svg", name: "Mistral AI", label: "Mistral AI" },
  { src: "/assets/tech/docker.svg", name: "Docker", label: "Docker" },
  { src: "/assets/tech/github.svg", name: "GitHub", label: "GitHub" },
];

const groups = [
  { id: "institutions", label: "Institutions", logos: partners.institutions.logos.filter((l): l is Logo => !!l.src) },
  { id: "companies", label: "Companies", logos: companies },
  { id: "tech", label: "Tech partners", logos: tech },
] as const;
type GroupId = (typeof groups)[number]["id"];

/** Splits logos into two rows, repeating short sets so each row fills the strip. */
function rows(logos: readonly Logo[]): [Logo[], Logo[]] {
  const fill = (r: Logo[]) => { const out = [...r]; while (r.length && out.length < 6) out.push(...r); return out; };
  // a short set: both rows carry every logo, the second starting one along, so they alternate
  if (logos.length < 6) return [fill([...logos]), fill([...logos.slice(1), ...logos.slice(0, 1)])];
  return [fill(logos.filter((_, i) => i % 2 === 0)), fill(logos.filter((_, i) => i % 2 === 1))];
}

function Tile({ l }: { l: Logo }) {
  return (
    <span className={`trust__tile${l.label ? " trust__tile--mark" : ""}`}>
      <Image src={l.src} alt="" width={360} height={240} sizes="180px" />
      {l.label && <b>{l.label}</b>}
    </span>
  );
}

/**
 * Trusted by: the heading on the left, three tabs on the right (institutions, companies, tech partners);
 * each tab is two rows of logo tiles scrolling in opposite directions (pause on hover; still under
 * reduced motion). Arrow keys switch tabs. The names are listed once for assistive tech.
 */
export default function TrustedBy() {
  const [on, setOn] = useState<GroupId>("institutions");
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const i = groups.findIndex((g) => g.id === on), n = e.key === "ArrowRight" ? 1 : -1;
    const next = groups[(i + n + groups.length) % groups.length].id;
    setOn(next);
    document.getElementById(`trust-tab-${next}`)?.focus();
  };

  const tabs = (
    <div className="trust__tabs" role="tablist" aria-label="Trusted by" onKeyDown={onKey}>
      {groups.map((g) => (
        <button key={g.id} id={`trust-tab-${g.id}`} type="button" role="tab" aria-selected={on === g.id} aria-controls={`trust-panel-${g.id}`}
          tabIndex={on === g.id ? 0 : -1} className="trust__tab" onClick={() => setOn(g.id)}>
          {g.label}
        </button>
      ))}
    </div>
  );

  return (
    <div className="trust">
      <Head pill="Trusted by" title={<>Institutions and industry <span className="grad">that learn with us.</span></>} action={tabs} />
      {groups.map((g) => {
        const [r1, r2] = rows(g.logos);
        return (
          <div key={g.id} id={`trust-panel-${g.id}`} role="tabpanel" aria-labelledby={`trust-tab-${g.id}`} hidden={on !== g.id} className="trust__panel">
            <ul className="sr-only">{g.logos.map((l) => <li key={l.name}>{l.name}</li>)}</ul>
            <div className="trust__rows" aria-hidden="true">
              <Marquee duration={38} className="trust__strip">{r1.map((l, i) => <Tile key={`a${i}`} l={l} />)}</Marquee>
              <Marquee duration={44} reverse className="trust__strip">{r2.map((l, i) => <Tile key={`b${i}`} l={l} />)}</Marquee>
            </div>
          </div>
        );
      })}
    </div>
  );
}
