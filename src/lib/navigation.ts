export type Site = "corporate" | "advisory";

const domain = "fruehling-corporate.de";
export const hosts = {
  corporate: "www." + domain,
  advisory: "advisory." + domain,
} as const;

export function siteFromHost(host: string | null): Site {
  const name = host?.toLowerCase().split(":")[0];
  return name === hosts.advisory || name === "advisory.localhost"
    ? "advisory"
    : "corporate";
}

export function baseFor(site: Site, host: string | null) {
  const local = host?.match(
    /^(?:advisory\.)?(?:localhost|127\.0\.0\.1)(:\d{1,5})?$/i,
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
} as const;

export const topics = {
  nachfolge: "Unternehmensnachfolge",
  vorstellung: "Ein Unternehmen vorstellen",
  vertrieb: "External Sales Advisory",
  pruefung: "Operational Due Diligence",
  verhandlung: "Verhandlungsberatung",
  sonstiges: "Sonstige Anfrage",
};

export function selectedTopic(site: Site, value?: string) {
  return (
    sites[site].topics.find((key) => key === value) ?? sites[site].topics[0]
  );
}
