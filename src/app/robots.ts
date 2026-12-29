import type { MetadataRoute } from "next";
import { currentSite } from "@/lib/site";
import { hosts } from "@/lib/navigation";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = "https://" + hosts[await currentSite()];
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: host + "/sitemap.xml",
    host,
  };
}
