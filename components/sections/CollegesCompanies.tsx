import Link from "next/link";
import Icon, { type IconName } from "@/components/Icon";
import { path as fdePath } from "@/lib/fdeCampus";

/*
 * For colleges and companies (home, below Our programs): one band, two tiles, both leading to Partner with us.
 * The FDE campus program is reachable only from the colleges tile; it is never listed with the individual programs.
 */
const tiles: { icon: IconName; title: string; href: string; items: { label: string; href?: string }[] }[] = [
  {
    icon: "uni", title: "Colleges", href: "/partner/institutions",
    items: [{ label: "FDE campus program", href: fdePath }, { label: "Faculty development programs" }, { label: "Value-added courses" }],
  },
  {
    icon: "briefcase", title: "Companies", href: "/partner/corporates",
    items: [{ label: "Corporate AI training" }, { label: "Private batches of Advanced GenAI & Leadership" }],
  },
];

export default function CollegesCompanies() {
  return (
    <div className="orgs">
      {tiles.map((t, i) => (
        <article key={t.title} className="orgs__tile" data-reveal="" style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}>
          <h3><Icon name={t.icon} />{t.title}</h3>
          <ul>
            {t.items.map((it) => (
              <li key={it.label}>{it.href ? <Link className="pg-a" href={it.href}>{it.label}</Link> : it.label}</li>
            ))}
          </ul>
          <Link className="btn btn--ghost btn--lg" href={t.href}>Partner with us <Icon name="arrow" className="i--arrow" /></Link>
        </article>
      ))}
    </div>
  );
}
