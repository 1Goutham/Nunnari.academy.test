import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import { site } from "@/lib/site";
import FooterLight from "@/components/FooterLight";

const cols = [
  { title: "Programs", links: [["/programs/genai-essentials", "GenAI Essentials"], ["/programs/ai-engineering", "AI Engineering"], ["/programs/advanced-genai-leadership", "Advanced GenAI & Leadership"], ["/programs", "All programs"]] },
  { title: "Partner with us", links: [["/partner/institutions", "Institutions"], ["/partner/corporates", "Corporates"]] },
  { title: "Explore", links: [["/explore#workshops", "Workshops"], ["/explore#testimonials", "Testimonials"], ["/explore#community", "Community"]] },
  { title: "Company", links: [["/#who-we-are", "About Nunnari"], ["/#company", "Nunnari Labs & DeepWeaver"], ["/help", "Help & contact"]] },
];
const legal = [["/terms", "Terms"], ["/privacy", "Privacy"], ["/refund", "Refund policy"]];

/**
 * Footer: brand and back-to-top; contact beside four link columns; a slim legal and social row;
 * and the name set huge across the foot, cropped and fading into the ink.
 */
export default function Footer() {
  return (
    <footer className="site-footer ft">
      <div className="container">
        <div className="ft__top">
          <div className="ft__brand">
            <Image src="/assets/brand/academy-horizontal-white.png" alt="Nunnari Academy" width={617} height={216} />
            <p>Practical AI learning in English and Tamil, and a pioneering AI community that builds together.</p>
          </div>
          <button className="ft__up" type="button" data-to-top="">Back to top <Icon name="arrow-up" /></button>
        </div>

        <div className="ft__mid">
          <div className="ft__contact">
            <h3>Contact</h3>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.phone.href}>{site.phone.label}</a>
            <p>Coimbatore, India</p>
          </div>
          <div className="ft__cols">
            {cols.map((c) => (
              <nav className="ft__col" key={c.title} aria-label={c.title}>
                <h3>{c.title}</h3>
                <ul>{c.links.map(([href, label]) => <li key={href}><Link prefetch={false} href={href}>{label}</Link></li>)}</ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="ft__bottom">
          <p>© {new Date().getFullYear()} Nunnari Academy. All rights reserved.</p>
          <nav className="ft__legal" aria-label="Legal">
            {legal.map(([href, label]) => <Link key={href} prefetch={false} href={href}>{label}</Link>)}
          </nav>
          <div className="ft__socials">
            {site.socials.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noopener" aria-label={s.label}><Icon name={s.icon} /></a>)}
          </div>
        </div>
      </div>

      {/* the name across the foot; a soft spotlight follows the pointer over it (FooterLight) */}
      <p className="ft__mark" aria-hidden="true">Nunnari</p>
      <FooterLight />
    </footer>
  );
}
