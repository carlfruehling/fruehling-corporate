import { currentSite, pageMeta } from "@/lib/site";
import { sites, hosts } from "@/lib/navigation";
import { Succession } from "@/components/succession";
import { Advisory } from "@/components/advisory";
import { Engineering } from "@/components/engineering";

export function generateMetadata() {
  return pageMeta("/");
}

export default async function Home() {
  const site = await currentSite();
  const url = "https://" + hosts[site];
  const schema = {
    "@context": "https://schema.org",
    "@type": site === "corporate" ? "Organization" : "ProfessionalService",
    name: "Fruehling " + sites[site].brand,
    legalName: "Fruehling Corporate GmbH",
    description: sites[site].description,
    url,
    founder: { "@type": "Person", name: "Carl Frühling", url: url + "/about" },
    email: "info@fruehling-corporate.de",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hamburg",
      postalCode: "22589",
      addressCountry: "DE",
      streetAddress: "Sülldorfer Landstraße 227a",
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {site === "corporate" ? (
        <Succession />
      ) : site === "advisory" ? (
        <Advisory />
      ) : (
        <Engineering />
      )}
    </>
  );
}
