import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Icon from "@/components/Icon";
import { Cta, Head, PageHero } from "@/components/ui/Blocks";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";
import { site } from "@/lib/site";
import * as c from "@/lib/fdeCampus";

export const metadata: Metadata = pageMeta({
  title: "Forward Deployed Engineering Campus Program",
  description: "A 6-month, on-campus Forward Deployed Engineering program for selected final-year students: build, evaluate, deploy and support a real AI system.",
  path: c.path,
});

/** FDE campus program, for colleges. Copy in lib/fdeCampus.ts, laid out in the order of the content pack. */
export default function FdeCampusPage() {
  const mail = `mailto:${site.email}?subject=${encodeURIComponent("FDE Campus Program")}`;
  const actions = <button className="btn btn--primary btn--lg" type="button" data-enquire={c.topic}>{c.cta} <Icon name="arrow" className="i--arrow" /></button>;
  return (
    <>
      <JsonLd data={[breadcrumbs([{ name: "Institutional collaboration", path: "/partner/institutions" }, { name: "FDE Campus Program", path: c.path }])]} />
      <PageHero
        crumbs={[{ href: "/partner/institutions", label: "For colleges" }, { href: c.path, label: "FDE Campus Program" }]}
        pill="For colleges"
        title={<>Forward Deployed Engineering (FDE): <span className="grad">Campus Program</span></>}
        lead="Students take an AI system from a demo to something real people use every day, guided by engineers from Nunnari Labs."
        facts={[
          { icon: "clock", title: "6 months", sub: "About 300 guided hours" },
          { icon: "uni", title: "On campus", sub: "Monday to Friday" },
          { icon: "users", title: "Selected final-year students", sub: "15 to 25 per cohort" },
        ]}
        art="stack"
        actions={actions}
      />

      <section className="section section--dark" id="overview">
        <div className="container pg-split">
          <Head pill="Overview" title={<>From a demo to something <span className="grad">people use every day.</span></>} />
          <div className="pg-copy" data-reveal="">{c.overview.map((t) => <p key={t}>{t}</p>)}</div>
        </div>
      </section>

      <section className="section" id="at-a-glance">
        <div className="container pg-split">
          <Head title={<>At a <span className="grad">glance.</span></>} />
          <dl className="pg-dl pg-dl--wide" data-reveal="">{c.glance.map((g) => <div key={g.k}><dt>{g.k}</dt><dd>{g.v}</dd></div>)}</dl>
        </div>
      </section>

      <section className="section section--dark" id="who">
        <div className="container pg-split">
          <Head title={<>Who it <span className="grad">is for.</span></>} />
          <ul className="pg-list" data-reveal="">{c.forWho.map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>
        </div>
      </section>

      <section className="section" id="learn">
        <div className="container">
          <Head title={<>What students <span className="grad">learn.</span></>} />
          <ol className="pg-ol pg-ol--titled" data-reveal="">
            {c.learn.map((l, i) => <li key={l.title}><span className="num">0{i + 1}</span><div><b>{l.title}</b><p>{l.text}</p></div></li>)}
          </ol>
        </div>
      </section>

      <section className="section section--dark" id="projects">
        <div className="container pg-cols">
          <div>
            <Head title={<span className="grad">Projects.</span>} />
            <p className="pg-copy" data-reveal="">{c.projects}</p>
          </div>
          <div>
            <Head title={<span className="grad">Assessment.</span>} />
            <p className="pg-copy" data-reveal="">{c.assessment}</p>
          </div>
        </div>
      </section>

      <section className="section" id="provides">
        <div className="container pg-split">
          <Head title={<>What the college <span className="grad">provides.</span></>} />
          <dl className="pg-dl pg-dl--wide" data-reveal="">
            <div><dt>The college</dt><dd>{c.provides.college}</dd></div>
            <div><dt>Nunnari Academy</dt><dd>{c.provides.academy}</dd></div>
          </dl>
        </div>
      </section>

      <Cta
        art="stack"
        title={<>Bring it to <span className="grad">your campus.</span></>}
        lead={<>Write to <a className="pg-a" href={mail}>{site.email}</a> with “FDE Campus Program” in the subject, or use the form. We will set up a call with your placement or academic team.</>}
        actions={actions}
      />
    </>
  );
}
