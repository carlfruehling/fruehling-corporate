import { IndiaProfile } from "@/components/india";
import Image from "next/image";
import { redirect } from "next/navigation";
import { Action, Facts, Invitation } from "@/components/content";
import { currentSite, pageMeta, siteURL } from "@/lib/site";

export async function generateMetadata() {
  const site = await currentSite();
  if (site === "india")
    return pageMeta(
      "/about",
      "Carl Frühling · Industrial representative in Europe",
      "Meet Carl Frühling, a mechanical engineer in Hamburg with experience in plant management in Pune and global automotive sales.",
    );
  const personal = site === "mbi";
  return pageMeta(
    "/about",
    "Carl Frühling · Maschinenbauingenieur und Unternehmer",
    personal
      ? "Der persönliche Nachfolger hinter der Fruehling Corporate GmbH in Hamburg. Lernen Sie Carl Frühling und seine Erfahrung in der Werkleitung kennen."
      : "Vom Produktionsstandort in Pune zur globalen Kundenverantwortung. Carl Frühlings Erfahrung als Werkleiter und Verhandlungsführer.",
  );
}

export default async function About() {
  const site = await currentSite();
  if (site === "india") return <IndiaProfile />;
  if (site === "corporate") redirect((await siteURL("mbi")) + "/about");
  if (site === "engineering") redirect("/");
  const personal = site === "mbi";
  return (
    <>
      <section className="wrap block bio">
        <Image
          src="/medien/carl.webp"
          alt="Carl Frühling"
          loading="eager"
          fetchPriority="high"
          width={960}
          height={1443}
          sizes="(max-width:740px) 88vw, 34vw"
        />
        <div>
          <span className="kicker">Geschäftsführender Gesellschafter</span>
          <h1 className="section-title">Carl Frühling</h1>
          <p>
            Ich bin Maschinenbauingenieur und lebe in Hamburg. Meine beruflichen
            Stationen bei Erhardt+Leimer, Siemens, Kearney und Webasto haben mir
            ganz unterschiedliche Perspektiven auf industrielle Unternehmen
            eröffnet.
          </p>
          <p>
            {personal
              ? "Als Werkleiter habe ich gelernt, wie sehr ein Standort vom Erfahrungswissen seiner Mitarbeiter lebt. Wer einen Betrieb fortführt, sollte zuerst verstehen, was seine Mitarbeiter und Kunden an ihm schätzen."
              : "Als Werkleiter musste ich wissen, welche Stückzahlen eine Linie verlässlich schafft. In Gesprächen mit Automobilherstellern musste ich erklären, was eine Änderung der Abrufmengen für die Kosten je Teil bedeutet. Diese beiden Perspektiven bringe ich in Ihre Entscheidung ein."}
          </p>
          {personal && (
            <p>
              Heute vertrete ich den indischen Automobilzulieferer Rane Group in
              ganz Europa.
            </p>
          )}
          <Action secondary href={personal ? "/#suchprofil" : "/#pruefung"}>
            {personal ? "Mein Suchprofil" : "Meine Leistungen"}
          </Action>
        </div>
      </section>
      <section className="block tint">
        <div className="wrap columns">
          <div>
            <span className="kicker">Persönlicher Werdegang</span>
            <h2>Technik, Menschen und Zahlen.</h2>
            <p>
              Die Zahlen beschreiben meine damalige Verantwortung bei Webasto.
              Ende 2025 habe ich in Hamburg die Fruehling Corporate GmbH
              gegründet.
            </p>
          </div>
          <Facts
            rows={[
              [
                "Ausbildung",
                "Maschinenbau an der Technischen Universität München, Masterarbeit am Massachusetts Institute of Technology (MIT)",
              ],
              [
                "Assistenz",
                "Als Executive Assistant unterstützte ich den Vorstand von Webasto.",
              ],
              [
                "Werkleitung",
                "Plant Director in Pune, Indien. Aufbau des Standorts von rund 60 auf über 300 Beschäftigte und Verantwortung für mehr als 34 Mio. Euro Jahresumsatz.",
              ],
              [
                "Vertrieb",
                "Director Global Account Management Roof Volume. Weltweite Kundenverantwortung für ein jährliches Geschäftsvolumen von über 400 Mio. Euro und Verhandlungen mit internationalen Automobilherstellern.",
              ],
            ]}
          />
        </div>
      </section>
      <Invitation
        title={
          personal
            ? "Wie stellen Sie sich die Übergabe vor?"
            : "Wobei darf ich Sie unterstützen?"
        }
        text={
          personal
            ? "Erzählen Sie mir, was Ihnen für die Zukunft Ihres Betriebs wichtig ist. Sie erreichen mich direkt und vertraulich."
            : "Nennen Sie mir kurz das Thema und den Zeitpunkt, bis zu dem Sie eine Entscheidung treffen müssen."
        }
        action="Gespräch vereinbaren"
      />
    </>
  );
}
