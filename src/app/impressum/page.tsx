import { pageMeta } from "@/lib/site";

export function generateMetadata() {
  return pageMeta(
    "/impressum",
    "Impressum",
    "Anbieter und Kontaktdaten der Fruehling Corporate GmbH in Hamburg.",
    false,
  );
}

export default function Impressum() {
  return (
    <article className="document">
      <h1>Impressum</h1>
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        Fruehling Corporate GmbH
        <br />
        Sitz der Gesellschaft in Hamburg, Deutschland
        <br />
        Sülldorfer Landstraße 227a
        <br />
        22589 Hamburg
        <br />
        Deutschland
      </p>
      <p>
        Geschäftsführer Carl Frühling
        <br />
        Amtsgericht Hamburg · HRB 195704
      </p>
      <h2>Kontakt</h2>
      <p>
        <a href="mailto:info@fruehling-corporate.de">
          info@fruehling-corporate.de
        </a>
        <br />
        <a href="tel:+494094363116">+49 40 9436 3116</a>
      </p>
      <h2>Verantwortlich für redaktionelle Inhalte nach § 18 Abs. 2 MStV</h2>
      <p>
        Carl Frühling
        <br />
        Sülldorfer Landstraße 227a
        <br />
        22589 Hamburg
      </p>
      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        Die Fruehling Corporate GmbH ist weder bereit noch verpflichtet, an
        Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
        teilzunehmen.
      </p>
    </article>
  );
}
