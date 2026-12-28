import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { currentSite } from "@/lib/site";
import { sites } from "@/lib/navigation";
import "./globals.css";

import localFont from "next/font/local";

const manrope = localFont({
  src: "../../public/medien/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--manrope",
  display: "swap",
});
const newsreader = localFont({
  src: [
    {
      path: "../../public/medien/newsreader-latin-wght-normal.woff2",
      weight: "200 800",
      style: "normal",
    },
    {
      path: "../../public/medien/newsreader-latin-wght-italic.woff2",
      weight: "200 800",
      style: "italic",
    },
  ],
  variable: "--newsreader",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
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
      lang="de-DE"
      data-scroll-behavior="smooth"
    >
      <body className={site}>
        <a className="skip" href="#inhalt">
          Zum Inhalt
        </a>
        <SiteHeader site={site} config={{ brand, nav }} />
        <main id="inhalt">{children}</main>
        <SiteFooter site={site} />
      </body>
    </html>
  );
}
