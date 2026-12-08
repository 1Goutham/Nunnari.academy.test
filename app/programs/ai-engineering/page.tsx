import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Icon from "@/components/Icon";
import Accordion from "@/components/ui/Accordion";
import BrochureButton from "@/components/ui/BrochureButton";
import Until from "@/components/ui/Until";
import { Cta, Head, PageHero } from "@/components/ui/Blocks";
import { ToolsOrbit } from "@/components/ui/Illus";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, course, faqPage } from "@/lib/schema";
import { programs, programPath } from "@/lib/programs";
import * as c from "@/lib/aiEngineering";
import Pricing from "@/components/sections/Pricing";

export const metadata: Metadata = pageMeta({
  title: "AI Engineering Course: LLMs, APIs & Agents",
  description: "A 12-week, instructor-led AI engineering course, live online in Tamil and English. Build 11 projects, deploy your own AI agent and get placement support.",
  path: "/programs/ai-engineering",
});

/**
 * AI Engineering, the flagship program. The copy lives in lib/aiEngineering.ts and is laid out here in the
 * order of the content pack: at a glance → overview → who it is for and prerequisites → curriculum →
 * learning outcomes → tools → who teaches → career support → placement guarantee → how to join → FAQ.
 */
export default function AiEngineeringPage() {
  const p = programs.regular;
  const path = programPath("regular");
  const actions = <>
    <button className="btn btn--primary btn--lg" type="button" data-enquire={`Apply: ${p.name}`}>Apply now <Icon name="arrow" className="i--arrow" /></button>
    <BrochureButton program="regular" />
  </>;
  return (
    <>
      <JsonLd data={[course("regular"), faqPage(c.faq, path), breadcrumbs([{ name: "Programs", path: "/programs" }, { name: p.name, path }])]} />
      <PageHero
        crumbs={[{ href: "/programs", label: "Programs" }, { href: path, label: p.name }]}
        pill={`${p.name} · ${p.num}`}
        title={<>AI Engineering: <span className="grad">LLMs, APIs and Agents</span></>}
        lead={c.lead}
        facts={[
          { icon: "clock", title: "12 weeks", sub: "Instructor-led" },
          { icon: "monitor", title: "Live and hands-on", sub: "Online" },
          { icon: "lang", title: "Tamil and English", sub: "" },
        ]}
        art={p.art}
        actions={actions}
      />

      <section className="section section--dark" id="batch">
        <div className="container">
          <Head pill="At a glance" title={<>The next batch starts <span className="grad">{c.batch.startsShort}.</span></>} />
          <div className="pg-glance" data-reveal="">
            <dl className="pg-dl">
              {c.glance.map((g) => <div key={g.k}><dt>{g.k}</dt><dd>{g.v}</dd></div>)}
              <div><dt>Placement guarantee</dt><dd><a className="pg-a" href="#placement-guarantee">See the conditions below</a></dd></div>
            </dl>
            <aside className="pg-fee" aria-label="Fee">
              <span className="pg-fee__k">Fee</span>
              <strong className="pg-fee__v">{c.batch.fee}</strong>
              <Until date={c.batch.earlyBirdEnds}>
                <p className="pg-fee__eb"><b>Early bird {c.batch.earlyBird}</b> until {c.batch.earlyBirdUntil}.</p>
              </Until>
              <p>Pay in instalments via UPI.</p>
              <button className="btn btn--light btn--lg btn--block" type="button" data-enquire={`Apply: ${p.name}`}>Apply now <Icon name="arrow" className="i--arrow" /></button>
            </aside>
          </div>
        </div>
      </section>

      <section className="section" id="overview">
        <div className="container pg-split">
          <Head pill="Overview" title={<>Build real AI systems, <span className="grad">the way we build them.</span></>} />
          <div className="pg-copy" data-reveal="">{c.overview.map((t) => <p key={t}>{t}</p>)}</div>
        </div>
      </section>

      <section className="section section--dark" id="who">
        <div className="container pg-cols">
          <div>
            <Head title={<>Who it <span className="grad">is for.</span></>} />
            <ul className="pg-list" data-reveal="">{c.forWho.map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>
          </div>
          <div>
            <Head title={<span className="grad">Prerequisites.</span>} />
            <ul className="pg-list" data-reveal="">{c.prerequisites.map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section" id="curriculum">
        <div className="container">
          <Head pill="Curriculum" title={<>Twelve weeks, <span className="grad">eleven projects.</span></>} lead="Three modules of four weeks each. Every week ends with something that runs." />
          <div className="pg-mods">
            {c.modules.map((m, i) => (
              <section className="pg-mod" key={m.name} data-reveal="" aria-labelledby={`mod-${i + 1}`}>
                <header className="pg-mod__head">
                  <span className="num">Module {i + 1}</span>
                  <h3 id={`mod-${i + 1}`}>{m.name}</h3>
                  <span className="pg-mod__weeks">{m.weeks}</span>
                </header>
                <table className="pg-table">
                  <thead><tr><th scope="col">Week</th><th scope="col">Topic</th><th scope="col">Project</th></tr></thead>
                  <tbody>
                    {m.rows.map((r) => (
                      <tr key={r.week}>
                        <th scope="row"><span className="pg-table__wk">Week </span>{r.week}</th>
                        <td>{r.topic}</td>
                        <td>{r.project ? <span className="pg-proj">{r.project}</span> : <span className="pg-none" aria-label="No project this week">–</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            ))}
          </div>
          <p className="pg-note" data-reveal=""><b>Capstone tracks:</b> {c.capstone.tracks} {c.capstone.deliverables}</p>
        </div>
      </section>

      <section className="section section--dark" id="outcomes">
        <div className="container">
          <Head pill="Learning outcomes" title={<>By the end <span className="grad">you can:</span></>} />
          <ol className="pg-ol" data-reveal="">{c.outcomes.map((t, i) => <li key={t}><span className="num">0{i + 1}</span>{t}</li>)}</ol>
        </div>
      </section>

      <section className="section" id="tools">
        <div className="container pg-split">
          <Head pill="Tools and technology" title={<>The stack you will <span className="grad">build with.</span></>} />
          <dl className="pg-dl pg-dl--wide" data-reveal="">{c.tools.map((t) => <div key={t.group}><dt>{t.group}</dt><dd>{t.items}</dd></div>)}</dl>
        </div>
      </section>

      <section className="section section--dark" id="teachers">
        <div className="container pg-cols">
          <div>
            <Head title={<>Who <span className="grad">teaches.</span></>} />
            <ul className="pg-people" data-reveal="">
              {c.teachers.map((t) => (
                <li key={t.text}>{t.name && <><b>{t.name}</b><span>{t.role}</span></>}<p>{t.text}</p></li>
              ))}
            </ul>
          </div>
          <div>
            <Head title={<>Career <span className="grad">support.</span></>} />
            <ul className="pg-list" data-reveal="">{c.career.map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section" id="placement-guarantee">
        <div className="container pg-split">
          <Head title={<>Placement <span className="grad">guarantee.</span></>} />
          <div className="pg-copy" data-reveal="">
            <p>If you meet all of these conditions and are not placed within {c.guarantee.months} months of finishing the program, we refund <strong>{c.guarantee.refund}</strong>, as described in our <a className="pg-a" href="/refund">Refund Policy</a>:</p>
            <ul className="pg-list">{c.guarantee.conditions.map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>
            <p>{c.guarantee.placed}</p>
          </div>
        </div>
      </section>

      <section className="section section--dark" id="pricing">
        <div className="container">
          <Head pill="Pricing" title={<>Compare <span className="grad">all programs.</span></>} center />
          <Pricing current="regular" />
        </div>
      </section>

      <section className="section section--dark" id="join">
        <div className="container">
          <Head title={<>How to <span className="grad">join.</span></>} />
          <ol className="pg-steps" data-reveal="">{c.steps.map((t, i) => <li key={t}><span className="num">0{i + 1}</span><p>{t}</p></li>)}</ol>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container pg-split">
          <Head pill="FAQ" title={<>Questions, <span className="grad">answered.</span></>} />
          <Accordion items={c.faq} />
        </div>
      </section>

      <Cta
        title={<>Become an AI engineer <span className="grad">in 12 weeks.</span></>}
        lead={`The next batch starts ${c.batch.starts}, with ${c.batch.seats} seats.`}
        visual={<ToolsOrbit tools={[...p.tools.slice(0, 1), ...p.packages.slice(0, 3), ...p.tools.slice(1, 3)]} />}
        actions={actions}
      />
    </>
  );
}
