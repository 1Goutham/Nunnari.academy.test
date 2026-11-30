import { PageHero } from "@/components/ui/Blocks";
import { legal, type Block } from "@/lib/legal";

/** Inline text: **double asterisks** become bold. */
const rich = (t: string) => t.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

/** One block of a policy section: a paragraph, a bullet list or a table. */
function Body({ b }: { b: Block }) {
  if (typeof b === "string") return <p>{rich(b)}</p>;
  if ("ul" in b) return <ul>{b.ul.map((t) => <li key={t}>{rich(t)}</li>)}</ul>;
  return (
    <div className="prose__table">
      <table>
        <thead><tr>{b.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{b.table.rows.map((r) => <tr key={r[0]}>{r.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default function LegalPage({ id }: { id: keyof typeof legal }) {
  const d = legal[id];
  return (
    <>
      <PageHero pill="Support" title={d.title} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ display: "grid", justifyItems: "center" }}>
          <article className="prose" data-reveal="">
            {d.updated && <p className="prose__updated">Last updated: {d.updated}</p>}
            {d.sections.map((s, i) => (
              <div key={i}>{s.h && <h2>{s.h}</h2>}{s.p.map((b, k) => <Body key={k} b={b} />)}</div>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
