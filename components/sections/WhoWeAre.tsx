"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import Icon from "@/components/Icon";
import Marquee from "@/components/ui/Marquee";

type ChapterId = "mission" | "community" | "learners";
type Chapter = { id: ChapterId; label: string; title: ReactNode; text: string; mv?: [string, string][]; stats?: [number, string][]; navy?: boolean; logos?: boolean; link: { href: string; label: string } };

const chapters: Chapter[] = [
  {
    id: "mission", label: "Mission & vision",
    title: <>Making AI learning accessible <span className="grad">for everyone.</span></>,
    text: "We empower students and professionals with real AI skills, whatever their background, language or location.",
    mv: [
      ["Mission", "We empower students and professionals with real AI skills, whatever their background, language or location."],
      ["Vision", "Practical, accessible, future-ready AI education, from India for global learners."],
    ],
    link: { href: "/programs", label: "Explore programs" },
  },
  {
    id: "community", label: "Community & events",
    title: <>A growing community of <span className="grad">AI builders.</span></>,
    text: "Hands-on workshops, hackathons, expert talks and networking, together with AI Tamil Nadu and ML.Cbe.",
    stats: [[10000, "Community members"], [50, "Workshops & events"], [100, "Experts & speakers"]],
    link: { href: "/explore", label: "View events" },
  },
  {
    id: "learners", label: "Learners & partners",
    title: <>Real people.<br /><span className="grad">Real progress.</span></>,
    text: "Our learners build projects, get placed, start ventures and work at leading companies.",
    stats: [[500, "Students trained"], [200, "Projects built"], [50, "Placements & internships"]],
    navy: true, logos: true,
    link: { href: "/partner/institutions", label: "Partner with us" },
  },
];

// the companies we work with (Nunnari Labs client strip), white artwork for the dark card
const partnerLogos = [
  ["landcom", "Landcom"], ["arb", "ARB Corporation"], ["martin-group", "Martin Group"], ["forge", "Forge Innovation & Ventures"], ["scaler", "Scaler"],
  ["icliniq", "iCliniq"], ["saasant", "Saasant"], ["2bfound", "2B Found"], ["tristha", "Tristha Global"], ["hearsight", "HearSight"],
].map(([f, name]) => ({ src: `/assets/clients/white/${f}.webp`, name }));

/*
 * The collage: our own photos, scattered on a plane larger than the frame.
 * x, y, size are % of the plane (desktop: placed in the gaps the three cards leave: the band above the
 * second card, the strip between the two columns, and the corner below the second card); d is depth (parallax);
 * ch lists the chapters a photo belongs to. Mobile uses its own staggered strip (see mobile()).
 */
type Photo = { src: string; w: number; h: number; alt: string; cap: string; ch: ChapterId[]; x: number; y: number; size: number; d: number };
const photos: Photo[] = [
  { src: "/assets/img/events/ai-session.webp", w: 1400, h: 933, alt: "An introductory AI session with students", cap: "An introductory AI session", ch: ["mission"], x: 43.2, y: 7.1, size: 12.9, d: 1.25 },
  { src: "/assets/img/events/nvidia-summit.webp", w: 1400, h: 1050, alt: "Our team at the NVIDIA AI Summit", cap: "NVIDIA AI Summit", ch: ["community"], x: 59.1, y: 13.4, size: 9.8, d: .8 },
  { src: "/assets/img/community/evening-meetup.webp", w: 1208, h: 468, alt: "Our community gathered for a group photo at an evening meetup", cap: "Community meetup", ch: ["community"], x: 71.2, y: 6.2, size: 15.9, d: 1.1 },
  { src: "/assets/img/events/devfest-talk.webp", w: 1400, h: 933, alt: "A talk on open models at DevFest", cap: "A talk on open models, DevFest", ch: ["community"], x: 72.7, y: 17.0, size: 11.4, d: .9 },
  { src: "/assets/img/events/tensorflow-meetup.webp", w: 1400, h: 1050, alt: "TensorFlow User Group Coimbatore meetup", cap: "TensorFlow User Group Coimbatore", ch: ["community"], x: 43.9, y: 22.3, size: 11.4, d: 1.3 },
  { src: "/assets/img/community/classroom.webp", w: 764, h: 330, alt: "A full classroom of learners with laptops", cap: "A full classroom", ch: ["mission"], x: 42.4, y: 37.5, size: 15.2, d: .85 },
  { src: "/assets/img/events/forge-launch.webp", w: 1400, h: 933, alt: "Students at a program launch at Forge Factory, Coimbatore", cap: "Program launch, Forge Factory", ch: ["mission"], x: 44.7, y: 50.0, size: 12.1, d: 1.15 },
  { src: "/assets/img/community/fta-panel.webp", w: 528, h: 268, alt: "A panel discussion at the India–EU FTA Conclave", cap: "India–EU FTA Conclave", ch: ["learners"], x: 42.4, y: 64.3, size: 14.4, d: .8 },
  { src: "/assets/img/events/devfest-team.webp", w: 1400, h: 1050, alt: "The DevFest 2023 Coimbatore volunteer team", cap: "DevFest 2023, Coimbatore", ch: ["community"], x: 45.5, y: 77.7, size: 10.6, d: 1.2 },
  { src: "/assets/img/community/speaker.webp", w: 428, h: 260, alt: "One of our team speaking at an event", cap: "On stage", ch: ["learners"], x: 60.6, y: 74.1, size: 10.6, d: .9 },
  { src: "/assets/img/community/hybrid-session.webp", w: 1080, h: 326, alt: "Members and guests at a hybrid session, with speakers joining on screen", cap: "A hybrid session", ch: ["learners", "community"], x: 65.2, y: 84.8, size: 19.7, d: 1 },
  { src: "/assets/img/community/panel-speaker.webp", w: 544, h: 264, alt: "A speaker on an industry panel", cap: "On an industry panel", ch: ["learners"], x: 74.2, y: 73.2, size: 12.1, d: 1.3 },
];
// mobile: a staggered two-row strip across a wide plane, dragged sideways
const mobile = (i: number) => ({ mx: 1.5 + i * 8.2, my: i % 2 ? 51 + (i % 3) * 3 : 7 + (i % 3) * 3, mw: [15, 13, 16.5, 14, 13.5, 16][i % 6] });

/**
 * Who we are: an explorable collage of our own photos with the three cards in front of it, all visible at once:
 * the first on the left, the second on the right starting halfway down the first, the third on the left below.
 * Move the pointer to pan the collage (with depth), drag on touch; it drifts slowly when idle. Still under
 * reduced motion. On phones the collage is a strip above the cards, which stack.
 */
export default function WhoWeAre() {
  const field = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const f = field.current, p = plane.current;
    if (!f || !p) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = { x: 0, y: 0, tx: 0, ty: 0 };
    let raf = 0, visible = false, last = 0, drag: { x: number; y: number; tx: number; ty: number } | null = null;
    const max = () => ({ x: Math.max(0, (p.offsetWidth - f.offsetWidth) / 2), y: Math.max(0, (p.offsetHeight - f.offsetHeight) / 2) });
    const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));
    const apply = () => { f.style.setProperty("--px", s.x.toFixed(1)); f.style.setProperty("--py", s.y.toFixed(1)); };
    const tick = (t: number) => {
      raf = 0;
      if (!visible) return;
      const m = max();
      // idle: a slow, wide drift so the collage feels alive
      if (!drag && t - last > 2200 && !reduced) { s.tx = Math.sin(t / 7000) * m.x * .45; s.ty = Math.cos(t / 9000) * m.y * .4; }
      s.x += (s.tx - s.x) * (reduced ? 1 : .06); s.y += (s.ty - s.y) * (reduced ? 1 : .06);
      apply();
      if (!reduced || Math.abs(s.tx - s.x) > .5) raf = requestAnimationFrame(tick);
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const move = (e: PointerEvent) => {
      const m = max();
      if (drag) {
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        s.tx = clamp(drag.tx + dx * 1.2, m.x); s.ty = clamp(drag.ty + dy * 1.2, m.y);
      } else if (e.pointerType === "mouse") {
        const r = f.getBoundingClientRect();
        s.tx = -((e.clientX - r.left) / r.width - .5) * 2 * m.x; s.ty = -((e.clientY - r.top) / r.height - .5) * 2 * m.y;
      } else return;
      last = performance.now(); go();
    };
    const down = (e: PointerEvent) => { if (e.pointerType !== "mouse" || e.button === 0) drag = { x: e.clientX, y: e.clientY, tx: s.tx, ty: s.ty }; };
    const up = () => { drag = null; last = performance.now(); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { f.classList.add("is-in"); go(); } }, { threshold: .15 });
    io.observe(f);
    f.addEventListener("pointermove", move);
    f.addEventListener("pointerdown", down);
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);
    return () => { io.disconnect(); f.removeEventListener("pointermove", move); f.removeEventListener("pointerdown", down); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="who">
      <div className="who__field" ref={field}>
        <div className="who__plane" ref={plane}>
          {photos.map((p, i) => {
            const m = mobile(i);
            return (
              <figure key={p.src} className="who__ph" data-ch={p.ch.join(" ")}
                style={{ "--x": p.x, "--y": p.y, "--w": p.size, "--d": p.d, "--i": i, "--mx": m.mx, "--my": m.my, "--mw": m.mw, aspectRatio: `${p.w} / ${p.h}` } as React.CSSProperties}>
                <Image src={p.src} alt={p.alt} fill sizes="(max-width: 760px) 180px, 280px" draggable={false} />
                <figcaption>{p.cap}</figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      <div className="who__cards">
        {chapters.map((c, i) => (
          <article key={c.id} className="who__card" data-reveal="" style={{ "--d": `${i * 0.1}s` } as React.CSSProperties}>
            <div className="who__panel" data-on="">
              <p className="who__label"><span>0{i + 1}</span>{c.label}</p>
              <h3 className="who__title">{c.title}</h3>
              {c.mv ? (
                <dl className="who__mv">{c.mv.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              ) : <p className="who__text">{c.text}</p>}
              {c.navy && <p className="who__navy"><Icon name="shield" /><span>Proud partners of the <b>Indian Navy</b></span></p>}
              {c.stats && (
                <div className="who__stats">
                  {c.stats.map(([n, l]) => <div key={l}><strong data-count={n} data-suffix="+">{n.toLocaleString("en-IN")}+</strong><span>{l}</span></div>)}
                </div>
              )}
              {c.logos && (
                <div className="who__logos" aria-label="Companies we work with">
                  <Marquee duration={30}>
                    {partnerLogos.map((l) => <span key={l.name} className="who__logo"><Image src={l.src} alt={l.name} width={600} height={200} sizes="96px" /></span>)}
                  </Marquee>
                </div>
              )}
              <Link className="btn btn--ghost who__link" href={c.link.href}>{c.link.label} <Icon name="arrow" className="i--arrow" /></Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
