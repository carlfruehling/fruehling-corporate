export type Site = "corporate" | "advisory" | "engineering";

const domain = "fruehling-corporate.de";
export const hosts = {
  corporate: "www." + domain,
  advisory: "advisory." + domain,
  engineering: "engineering." + domain,
} as const;

export function siteFromHost(host: string | null): Site {
  const name = host?.toLowerCase().split(":")[0];
  for (const site of ["advisory", "engineering"] as const) {
    if (name === hosts[site] || name === site + ".localhost") return site;
  }
  return "corporate";
}

export function baseFor(site: Site, host: string | null) {
  const local = host?.match(
    /^(?:(?:engineering|advisory)\.)?(?:localhost|127\.0\.0\.1)(:\d{1,5})?$/i,
  );
  if (!local) return "https://" + hosts[site];
  const name = site === "corporate" ? "localhost" : site + ".localhost";
  return "http://" + name + (local[1] ?? "");
}

export const sites = {
  corporate: {
    brand: "Corporate",
    title: "Unternehmensnachfolge in Hamburg und Norddeutschland",
    description:
      "Carl Frühling sucht einen etablierten Industriebetrieb in Hamburg, Schleswig-Holstein oder im Norden, den er persönlich übernimmt und langfristig führt.",
    image: "carl.webp",
    nav: [
      ["Nachfolge", "/#nachfolge"],
      ["Suchprofil", "/#suchprofil"],
      ["Über mich", "/about"],
      ["Fragen", "/#fragen"],
    ],
    topics: ["nachfolge", "vorstellung", "sonstiges"],
  },
  advisory: {
    brand: "Advisory",
    title: "Operational Due Diligence und OEM-Verhandlungen",
    description:
      "Carl Frühling prüft Produktion und Investitionsbedarf vor dem Unternehmenskauf und bereitet industrielle Zulieferer auf Preisverhandlungen vor.",
    image: "hafen.webp",
    nav: [
      ["Due Diligence", "/#pruefung"],
      ["Verhandlungen", "/#verhandlung"],
      ["Über mich", "/about"],
      ["Downloads", "/downloads"],
    ],
    topics: ["pruefung", "verhandlung", "sonstiges"],
  },
  engineering: {
    brand: "Engineering",
    title: "Produktions-Profit-Tool für Fertigungsaufträge",
    description:
      "Fertigungsaufträge über Vollkosten, Grenzkosten und Deckungsbeitrag je Stunde vergleichen.",
    image: "stahl.webp",
    nav: [["Produktions-Profit-Tool", "/"]],
    topics: ["tool", "sonstiges"],
  },
} as const;

export const topics = {
  nachfolge: "Unternehmensnachfolge",
  vorstellung: "Ein Unternehmen vorstellen",
  pruefung: "Operational Due Diligence",
  verhandlung: "Verhandlungsberatung",
  tool: "Frage zum Produktions-Profit-Tool",
  sonstiges: "Sonstige Anfrage",
};

export function selectedTopic(site: Site, value?: string) {
  return (
    sites[site].topics.find((key) => key === value) ?? sites[site].topics[0]
  );
}
