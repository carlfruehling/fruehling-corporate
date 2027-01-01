export type Site = "corporate" | "mbi" | "advisory" | "engineering" | "india";

const domain = "fruehling-corporate.de";
export const hosts = {
  mbi: "mbi." + domain,
  corporate: "www." + domain,
  advisory: "advisory." + domain,
  india: "india." + domain,
  engineering: "engineering." + domain,
} as const;

export function siteFromHost(host: string | null): Site {
  const name = host?.toLowerCase().split(":")[0];
  for (const site of ["mbi", "advisory", "engineering", "india"] as const) {
    if (name === hosts[site] || name === site + ".localhost") return site;
  }
  return "corporate";
}

export function baseFor(site: Site, host: string | null) {
  const local = host?.match(
    /^(?:(?:mbi|engineering|advisory|india)\.)?(?:localhost|127\.0\.0\.1)(:\d{1,5})?$/i,
  );
  if (!local) return "https://" + hosts[site];
  const name = site === "corporate" ? "localhost" : site + ".localhost";
  return "http://" + name + (local[1] ?? "");
}

export const sites = {
  corporate: {
    brand: "Corporate",
    title: "Portfolio von Carl Frühling",
    description:
      "Unternehmensnachfolge und Unternehmensberatung mit Carl Frühling in Hamburg. Wählen Sie den passenden Bereich für Ihr Anliegen.",
    image: "carl.webp",
    nav: [["Portfolio", "/"]],
    topics: ["sonstiges", "nachfolge", "vorstellung", "vertrieb", "pruefung", "verhandlung"],
  },
  mbi: {
    brand: "MBI",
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
    title: "External Sales Advisory, Due Diligence und OEM-Verhandlungen",
    description:
      "Carl Frühling unterstützt Technologieanbieter im Industrievertrieb, prüft Werke vor dem Kauf und bereitet Zulieferer auf OEM-Verhandlungen vor.",
    image: "hafen.webp",
    nav: [
      ["Vertrieb", "/#vertrieb"],
      ["Due Diligence", "/#pruefung"],
      ["Verhandlungen", "/#verhandlung"],
      ["Über mich", "/about"],
      ["Downloads", "/downloads"],
    ],
    topics: ["vertrieb", "pruefung", "verhandlung", "sonstiges"],
  },
  india: {
    brand: "India & Europe",
    title:
      "European representation for Indian manufacturers | India–Europe M&A",
    description:
      "Independent sales representation in Europe for Indian industrial suppliers. Market entry, acquisitions and partnerships between India and Europe with Carl Frühling.",
    image: "carl.webp",
    nav: [
      ["Representation", "/#representation"],
      ["Market entry", "/#entry"],
      ["M&A", "/#transactions"],
      ["About Carl", "/about"],
    ],
    topics: ["representation", "entry", "europe", "india", "sale", "other"],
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
  vertrieb: "External Sales Advisory",
  pruefung: "Operational Due Diligence",
  verhandlung: "Verhandlungsberatung",
  representation: "Representation in Europe",
  entry: "European market entry",
  europe: "Acquisition or partner in Europe",
  india: "Acquisition or partner in India",
  sale: "Sale of a business",
  other: "Other enquiry",
  tool: "Frage zum Produktions-Profit-Tool",
  sonstiges: "Sonstige Anfrage",
};

export function selectedTopic(site: Site, value?: string) {
  return (
    sites[site].topics.find((key) => key === value) ?? sites[site].topics[0]
  );
}
