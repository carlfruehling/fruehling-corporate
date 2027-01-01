import { India } from "@/components/india";
import Head from "next/head";
import type { GetServerSideProps } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Portfolio } from "@/components/portfolio";
import { baseFor, siteFromHost, sites, hosts, type Site } from "@/lib/navigation";
import { Succession } from "@/components/succession";
import { Advisory } from "@/components/advisory";
import { Engineering } from "@/components/engineering";

// Landing pages only need the menu. Skip React hydration in production.
export const config = { runtime: "nodejs", unstable_runtimeJS: false };
type Props = { site: Site; mbi: string; advisory: string };

export const getServerSideProps: GetServerSideProps<Props> = async ({ req }) => {
  const host = req.headers.host ?? null;
  return {
    props: {
      site: siteFromHost(host),
      mbi: baseFor("mbi", host),
      advisory: baseFor("advisory", host),
    },
  };
};

const menuScript = `{
const header=document.getElementById("start"),button=header.querySelector(".menu");
function toggle(open){
 header.querySelector(".bar").classList.toggle("open",open);
 button.setAttribute("aria-expanded",String(open));
 button.setAttribute("aria-label",open?button.dataset.close:button.dataset.open);
}
button.onclick=()=>toggle(button.getAttribute("aria-expanded")!=="true");
header.onkeydown=e=>{if(e.key==="Escape" && button.getAttribute("aria-expanded")==="true"){toggle(false);button.focus()}};
header.onfocusout=e=>{if(!header.contains(e.relatedTarget)) toggle(false)};
header.onclick=e=>{if(e.target.closest("a"))toggle(false)};
}`;

export default function Home({ site, mbi, advisory }: Props) {
  const data = sites[site];
  const name = "Fruehling " + data.brand;
  const title = data.title + " | " + name;
  const picture = "https://" + hosts[site] + "/medien/" + data.image;
  const url = "https://" + hosts[site];
  const schema = {
    "@context": "https://schema.org",
    "@type": site === "corporate" ? "Organization" : "ProfessionalService",
    name: "Fruehling " + sites[site].brand,
    legalName: "Fruehling Corporate GmbH",
    description: sites[site].description,
    url,
    founder: { "@type": "Person", name: "Carl Frühling", url: (site === "corporate" ? "https://" + hosts.mbi : url) + "/about" },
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
      <Head>
        <title>{title}</title>
        <meta name="description" content={data.description} />
        <link rel="canonical" href={url + "/"} />
        <link rel="icon" href="/favicon.svg" />
        <meta property="og:type" content="website" />
        <meta
          property="og:locale"
          content={site === "india" ? "en_GB" : "de_DE"}
        />
        <meta property="og:site_name" content={name} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={data.description} />
        <meta property="og:url" content={url + "/"} />
        <meta property="og:image" content={picture} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={data.description} />
        <meta name="twitter:image" content={picture} />
      </Head>
      <a className="skip" href="#inhalt">
        {site === "india" ? "Skip to content" : "Zum Inhalt"}
      </a>
      <SiteHeader site={site} config={data} />
      <main id="inhalt">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        {site === "corporate" ? (
          <Portfolio mbi={mbi} advisory={advisory} />
        ) : site === "mbi" ? (
          <Succession />
        ) : site === "advisory" ? (
          <Advisory />
        ) : site === "india" ? (
          <India />
        ) : (
          <Engineering />
        )}
      </main>
      <SiteFooter site={site} />
      {process.env.NODE_ENV === "production" && (
        <script dangerouslySetInnerHTML={{ __html: menuScript }} />
      )}
    </>
  );
}
