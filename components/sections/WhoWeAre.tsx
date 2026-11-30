import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Icon from "@/components/Icon";

type Item = {
  id: string; label: string; title: ReactNode; text?: string; mv?: [string, string][]; stats?: [number, string][]; navy?: boolean;
  photo: { src: string; w: number; h: number; alt: string }; link: { href: string; label: string };
};

const items: Item[] = [
  {
    id: "mission", label: "Mission & vision",
    title: <>Making AI learning accessible <span className="grad">for everyone.</span></>,
    mv: [
      ["Mission", "We empower students and professionals with real AI skills, whatever their background, language or location."],
      ["Vision", "Practical, accessible, future-ready AI education, from India for global learners."],
    ],
    photo: { src: "/assets/img/events/ai-session.webp", w: 1400, h: 933, alt: "An introductory AI session with students" },
    link: { href: "/programs", label: "Explore programs" },
  },
  {
    id: "community", label: "Community & events",
    title: <>A growing community of <span className="grad">AI builders.</span></>,
    text: "Hands-on workshops, hackathons, expert talks and networking, together with AI Tamil Nadu and ML.Cbe.",
    stats: [[10000, "Community members"], [50, "Workshops & events"], [100, "Experts & speakers"]],
    photo: { src: "/assets/img/events/devfest-team.webp", w: 1400, h: 1050, alt: "The DevFest 2023 Coimbatore volunteer team" },
    link: { href: "/explore", label: "View events" },
  },
  {
    id: "learners", label: "Learners & partners",
    title: <>Real people. <span className="grad">Real progress.</span></>,
    text: "Our learners build projects, get placed, start ventures and work at leading companies.",
    stats: [[500, "Students trained"], [200, "Projects built"], [50, "Placements & internships"]],
    navy: true,
    photo: { src: "/assets/img/events/forge-launch.webp", w: 1400, h: 933, alt: "Students at a program launch at Forge Factory, Coimbatore" },
    link: { href: "/partner/institutions", label: "Partner with us" },
  },
];

/** Who we are: three cards side by side, one per item (mission and vision, community, learners). They stack on phones. */
export default function WhoWeAre() {
  return (
    <div className="who3">
      {items.map((c, i) => (
        <article key={c.id} className="who3__card" data-reveal="" style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}>
          <div className="who3__photo"><Image src={c.photo.src} alt={c.photo.alt} width={c.photo.w} height={c.photo.h} sizes="(max-width: 900px) 92vw, 380px" /></div>
          <div className="who3__body">
            <span className="who3__label"><span className="num">0{i + 1}</span>{c.label}</span>
            <h3>{c.title}</h3>
            {c.mv
              ? <dl className="who3__mv">{c.mv.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              : <p>{c.text}</p>}
            {c.navy && <p className="who3__navy"><Icon name="shield" /><span>Proud partners of the <b>Indian Navy</b></span></p>}
            {c.stats && (
              <div className="who3__stats">
                {c.stats.map(([n, l]) => <div key={l}><strong data-count={n} data-suffix="+">{n.toLocaleString("en-IN")}+</strong><span>{l}</span></div>)}
              </div>
            )}
            <Link className="link who3__link" href={c.link.href}>{c.link.label} <Icon name="arrow-ur" /></Link>
          </div>
        </article>
      ))}
    </div>
  );
}
