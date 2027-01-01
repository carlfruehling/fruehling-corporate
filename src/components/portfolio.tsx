import { ArrowUpRight } from "lucide-react";

export function Portfolio({ mbi, advisory }: { mbi: string; advisory: string }) {
  return (
    <section className="wrap portfolio">
      <div>
        <p className="kicker">Carl Frühling · Hamburg</p>
        <h1>Portfolio</h1>
      </div>
      <ul>
        <li>
          <a href={mbi}>
            <span>Unternehmens&shy;nachfolge</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
          <p>Ich suche einen Industriebetrieb im Norden, den ich persönlich übernehme und weiterführe.</p>
        </li>
        <li>
          <a href={advisory}>
            <span>Unternehmens&shy;beratung</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
          <p>Ich unterstütze Sie im Industrievertrieb, bei der Prüfung von Werken und in Preisverhandlungen.</p>
        </li>
        <li>
          <span>Unternehmens&shy;vertretung</span>
          <p>In Vorbereitung</p>
        </li>
        <li>
          <span>PartSuite</span>
          <p>In Vorbereitung</p>
        </li>
      </ul>
    </section>
  );
}
