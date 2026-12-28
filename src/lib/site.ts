import type { Metadata } from "next";
import { headers } from "next/headers";
import { baseFor, hosts, siteFromHost, sites, type Site } from "./navigation";

export async function currentSite() {
  return siteFromHost((await headers()).get("host"));
}

export async function siteURL(site: Site) {
  return baseFor(site, (await headers()).get("host"));
}

export async function pageMeta(
  path: string,
  title?: string,
  description?: string,
  index = true,
): Promise<Metadata> {
  const key = await currentSite();
  const site = sites[key];
  const base = "https://" + hosts[key];
  const name = "Fruehling " + site.brand;
  const fullTitle = (title ?? site.title) + " | " + name;
  const intro = description ?? site.description;
  const picture = base + "/medien/" + site.image;
  return {
    metadataBase: new URL(base),
    title: fullTitle,
    description: intro,
    alternates: { canonical: base + path },
    openGraph: {
      type: "website",
      locale: key === "india" ? "en_GB" : "de_DE",
      siteName: name,
      title: fullTitle,
      description: intro,
      url: base + path,
      images: [picture],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: intro,
      images: [picture],
    },
    robots: { index, follow: true },
    icons: { icon: "/favicon.svg" },
  };
}
