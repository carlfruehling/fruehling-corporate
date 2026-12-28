import { ArrowRight } from "lucide-react";
import { redirect } from "next/navigation";
import { Identity, Consent, Result } from "@/components/form-fields";
import { currentSite, pageMeta, siteURL } from "@/lib/site";

export function generateMetadata() {
  return pageMeta(
    "/downloads",
    "Leitfaden zur Due Diligence und Playbook WIN",
    "Unterlagen für den Werksbesuch vor dem Unternehmenskauf und für Preisverhandlungen zwischen Zulieferern und OEMs.",
  );
}

export default async function Downloads({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  if ((await currentSite()) !== "advisory") {
    redirect(
      (await siteURL("advisory")) +
        "/downloads" +
        (status ? "?status=" + encodeURIComponent(status) : ""),
    );
  }
  return (
    <>
      <section className="wrap columns block">
        <div>
          <span className="kicker">Downloads · Fruehling Advisory</span>
          <h1 className="section-title">Vor dem Werksbesuch</h1>
          <p>
            Wie belastbar sind die Kapazitätsreserven? Welche Investitionen
            stehen an? Der Leitfaden zur Operational Due Diligence strukturiert
            die Prüfung eines mittelständischen Produktionsbetriebs.
          </p>
        </div>
        <div className="book">
          <span className="kicker">Leitfaden · PDF</span>
          <h2>
            Operational
            <br />
            Due Diligence
          </h2>
          <a
            className="link"
            href="/medien/operational-due-diligence.pdf"
            download
          >
            Leitfaden herunterladen <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </section>
      <section className="block tint" id="playbook">
        <div className="wrap columns">
          <div>
            <span className="kicker">Playbook WIN · PDF</span>
            <h2>OEM-Verhandlungen meistern</h2>
            <p>
              Für Geschäftsführer und Vertriebsleiter, die Preisänderungen in
              laufenden Serienprojekten verhandeln.
            </p>
            <p>
              Das Playbook beschreibt vier häufige Fehler, drei
              Verhandlungssituationen und fünf Schritte für die Vorbereitung.
              Eine Arbeitsvorlage hilft Ihnen, Argumente und Zugeständnisse
              festzuhalten.
            </p>
            <p>
              Sie erhalten den Download-Link per E-Mail. Die Anforderung
              beinhaltet keine Newsletter-Anmeldung.
            </p>
          </div>
          <div>
            <Result status={status} />
            {status !== "playbook-sent" && (
              <form
                method="post"
                action="/api/playbook-request"
                className="fields"
              >
                <Identity />
                <label>
                  Unternehmen (optional)
                  <input
                    name="company"
                    maxLength={160}
                    autoComplete="organization"
                  />
                </label>
                <label>
                  Telefon (optional)
                  <input
                    type="tel"
                    name="mobilePhone"
                    maxLength={25}
                    autoComplete="tel"
                  />
                </label>
                <Consent playbook />
                <button type="submit" className="button">
                  Playbook anfordern <ArrowRight size={20} aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
