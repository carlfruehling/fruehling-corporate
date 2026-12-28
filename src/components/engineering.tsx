import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

// Die Engineering-Seite bleibt bis zur eigenen Ausarbeitung auf das Tool begrenzt.
export function Engineering() {
  return (
    <section className="machine">
      <div className="machineText">
        <span className="kicker">Fruehling Engineering</span>
        <h1 className="toolTitle">
          Produktions-
          <br />
          Profit-Tool
        </h1>
        <p>
          Vergleichen Sie Fertigungsaufträge anhand von Vollkosten, Grenzkosten
          und Deckungsbeitrag pro Stunde. So sehen Sie, wie sich ein Auftrag auf
          die verfügbare Kapazität auswirkt.
        </p>
        <a
          className="button"
          href="https://production-profit-tool.fruehling-corporate.de/"
        >
          Tool öffnen <ArrowUpRight aria-hidden="true" size={20} />
        </a>
      </div>
      <figure>
        <Image
          src="/medien/stahl.webp"
          alt="Illustrative Detailansicht eines schrägverzahnten Stahlrads"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(max-width:740px) 100vw, 50vw"
        />
        <figcaption>Illustration · Schrägverzahnung</figcaption>
      </figure>
    </section>
  );
}
