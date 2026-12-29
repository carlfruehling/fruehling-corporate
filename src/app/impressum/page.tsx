import { currentSite, pageMeta } from "@/lib/site";

export async function generateMetadata() {
  if ((await currentSite()) === "india")
    return pageMeta(
      "/impressum",
      "Legal notice",
      "Company details and contact information for Fruehling Corporate GmbH in Hamburg.",
      false,
    );
  return pageMeta(
    "/impressum",
    "Impressum",
    "Anbieter und Kontaktdaten der Fruehling Corporate GmbH in Hamburg.",
    false,
  );
}

export default async function Impressum() {
  const en = (await currentSite()) === "india";
  return (
    <article className="document">
      <h1>{en ? "Legal notice" : "Impressum"}</h1>
      <h2>
        {en ? "Information under section 5 DDG" : "Angaben gemäß § 5 DDG"}
      </h2>
      <p>
        Fruehling Corporate GmbH
        <br />
        {en
          ? "Registered office in Hamburg, Germany"
          : "Sitz der Gesellschaft in Hamburg, Deutschland"}
        <br />
        Sülldorfer Landstraße 227a
        <br />
        22589 Hamburg
        <br />
        {en ? "Germany" : "Deutschland"}
      </p>
      <p>
        {en ? "Managing Director" : "Geschäftsführer"} Carl Frühling
        <br />
        {en ? "Hamburg Local Court" : "Amtsgericht Hamburg"} · HRB 195704
      </p>
      <h2>{en ? "Contact" : "Kontakt"}</h2>
      <p>
        <a href="mailto:info@fruehling-corporate.de">
          info@fruehling-corporate.de
        </a>
        <br />
        <a href="tel:+494094363116">+49 40 9436 3116</a>
      </p>
      <h2>
        {en
          ? "Responsible for editorial content under section 18 (2) MStV"
          : "Verantwortlich für redaktionelle Inhalte nach § 18 Abs. 2 MStV"}
      </h2>
      <p>
        Carl Frühling
        <br />
        Sülldorfer Landstraße 227a
        <br />
        22589 Hamburg
      </p>
      {en ? (
        <>
          <h2>Consumer dispute resolution</h2>
          <p>
            Fruehling Corporate GmbH is neither willing nor obliged to
            participate in dispute resolution proceedings before a consumer
            arbitration body.
          </p>
        </>
      ) : (
        <>
          <h2>Verbraucherstreitbeilegung</h2>
          <p>
            Die Fruehling Corporate GmbH ist weder bereit noch verpflichtet, an
            Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
            teilzunehmen.
          </p>
        </>
      )}
    </article>
  );
}
