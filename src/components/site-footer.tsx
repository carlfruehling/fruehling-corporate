import Link from "next/link";
import { sites, type Site } from "@/lib/navigation";

export function SiteFooter({ site }: { site: Site }) {
  return (
    <footer>
      <div className="wrap">
        <div>
          Fruehling Corporate GmbH
          <br />
          Sülldorfer Landstraße 227a · 22589 Hamburg
        </div>
        <nav aria-label="Fußnavigation">
          {sites[site].nav.map(([title, url]) => (
            <Link prefetch={false} key={url} href={url}>
              {title}
            </Link>
          ))}
        </nav>
        <nav aria-label="Rechtliches und Kontakt">
          <Link prefetch={false} href="/contact">
            Kontakt
          </Link>
          <Link prefetch={false} href="/impressum">
            Impressum
          </Link>
          <Link prefetch={false} href="/datenschutz">
            Datenschutz
          </Link>
        </nav>
      </div>
    </footer>
  );
}
