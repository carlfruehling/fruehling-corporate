import type { MetadataRoute } from "next";
import { currentSite } from "@/lib/site";
import { hosts } from "@/lib/navigation";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = await currentSite();
  const paths =
    site === "engineering" || site === "corporate"
      ? ["/", "/contact"]
      : ["/", "/about", "/contact"];
  if (site === "advisory") paths.push("/downloads");
  return paths.map((path) => ({ url: "https://" + hosts[site] + path }));
}
