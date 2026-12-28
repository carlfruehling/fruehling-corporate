import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { currentSite } from "@/lib/site";
import { sites } from "@/lib/navigation";
import "./globals.css";

import { manrope, newsreader } from "@/lib/fonts";
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const site = await currentSite();
  const { brand, nav } = sites[site];
  return (
    <html
      className={manrope.variable + " " + newsreader.variable}
      lang={site === "india" ? "en" : "de-DE"}
      data-scroll-behavior="smooth"
    >
      <body className={site}>
        <a className="skip" href="#inhalt">
          {site === "india" ? "Skip to content" : "Zum Inhalt"}
        </a>
        <SiteHeader site={site} config={{ brand, nav }} />
        <main id="inhalt">{children}</main>
        <SiteFooter site={site} />
      </body>
    </html>
  );
}
