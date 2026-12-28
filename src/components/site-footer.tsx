import Link from "next/link";
import { sites, type Site } from "@/lib/navigation";

export function SiteFooter({ site }: { site: Site }) {
  const en = site === "india";
  return (
    <footer>
      <div className="wrap">
        <div>
          Fruehling Corporate GmbH
          <br />
          Sülldorfer Landstraße 227a · 22589 Hamburg
        </div>
        <nav aria-label={en ? "Footer navigation" : "Fußnavigation"}>
          {sites[site].nav.map(([title, url]) => (
            <Link prefetch={false} key={url} href={url}>
              {title}
            </Link>
          ))}
        </nav>
        <nav aria-label={en ? "Legal and contact" : "Rechtliches und Kontakt"}>
          <Link prefetch={false} href="/contact">
            {en ? "Contact" : "Kontakt"}
          </Link>
          <Link prefetch={false} href="/impressum">
            {en ? "Legal notice" : "Impressum"}
          </Link>
          <Link prefetch={false} href="/datenschutz">
            {en ? "Privacy" : "Datenschutz"}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
