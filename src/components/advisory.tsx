import Image from "next/image";
import { Action, Facts, Invitation } from "./content";

export function Advisory() {
  return (
    <>
      <section className="panorama">
        <Image
          src="/medien/hafen.webp"
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
        />
        <div className="wrap scene">
          <span className="kicker">Fruehling Advisory · Hamburg</span>
          <h1>
            Was leistet ein Werk
            <br />
            unter Volllast?
          </h1>
          <p>
            Ich bin Carl Frühling. Für Unternehmenskäufer prüfe ich Produktion
            und Investitionsbedarf. Industrielle Zulieferer unterstütze ich in
            Preisverhandlungen mit ihren Kunden.
          </p>
          <div className="actions">
            <Action topic="pruefung">Werksprüfung anfragen</Action>
            <Action href="#verhandlung" secondary>
              OEM-Verhandlungen
            </Action>
          </div>
        </div>
      </section>
      <section id="pruefung" className="wrap block columns">
        <div>
          <span className="kicker">Operational Due Diligence</span>
          <h2>Trägt die Produktion den Businessplan?</h2>
          <p>
            Sie prüfen die Übernahme eines Fertigungsbetriebs. Die geplante
            Absatzsteigerung wirkt plausibel. Aber reicht die freie Kapazität an
            der Engpassmaschine nach Abzug von Rüstzeiten, Wartung und
            Ausschuss?
          </p>
          <p>
            Für Investoren, strategische Käufer und künftige Inhaber grenze ich
            zuerst die kaufentscheidenden Fragen ein. Der Umfang reicht vom
            gezielten Werksbesuch bis zur vollständigen operativen Prüfung.
          </p>
          <Action topic="pruefung" secondary>
            Prüfumfang abstimmen
          </Action>
        </div>
        <Facts
          rows={[
            [
              "Vorbereitung",
              "Planmengen, Schichtmodelle, Anlagenliste, Qualitätsdaten und Investitionshistorie sichten",
            ],
            [
              "Vor Ort",
              "Materialfluss verfolgen, Engpässe prüfen und die Annahmen mit Werksleitung und Schlüsselpersonen besprechen",
            ],
            [
              "Auswertung",
              "Kapazitätsreserven, Ersatzinvestitionen und Abhängigkeiten von Lieferanten oder einzelnen Mitarbeitern bewerten",
            ],
            [
              "Ergebnis",
              "Priorisierte Risiken mit Belegen, offenen Fragen und Maßnahmen für die ersten 100 Tage",
            ],
          ]}
        />
      </section>
      <section id="verhandlung" className="tint block">
        <div className="wrap columns">
          <div>
            <span className="kicker">Strategische Verhandlungen</span>
            <h2>Wenn der Kunde die Preisanpassung ablehnt.</h2>
            <p>
              Ihre Kosten sind gestiegen, der Einkauf verlangt dennoch eine
              Preissenkung. Gemeinsam mit Geschäftsführung und Vertrieb bereite
              ich das nächste Kundengespräch vor.
            </p>
            <Action topic="verhandlung" secondary>
              Verhandlung vorbereiten
            </Action>
          </div>
          <div>
            <h3>Ein konkreter Kundenfall als Einstieg</h3>
            <p>
              Wir vergleichen die Kalkulation bei Auftragsvergabe mit den
              heutigen Mengen, Materialpreisen und Logistikkosten. Daraus
              entsteht eine nachvollziehbare Rechnung je Bauteil.
            </p>
            <h3>Eine Probe vor dem Termin</h3>
            <p>
              Ich übernehme in der Simulation die Rolle des Einkaufs. Wir testen
              Einwände, legen die Reihenfolge der Argumente fest und definieren,
              welche Gegenleistung ein Zugeständnis rechtfertigt.
            </p>
            <h3>Ihr Ergebnis</h3>
            <p>
              Sie erhalten einen Gesprächsleitfaden mit Forderung,
              Verhandlungsgrenzen und Alternativen für unterschiedliche
              Gesprächsverläufe.
            </p>
          </div>
        </div>
      </section>
      <section className="wrap block columns">
        <div>
          <span className="kicker">Ihr Ansprechpartner</span>
          <h2>Carl Frühling</h2>
          <p>
            Bei Webasto leitete ich ein Produktionswerk in Indien und
            verantwortete anschließend internationale Kundenbeziehungen mit
            einem jährlichen Geschäftsvolumen von über 400 Millionen Euro.
          </p>
          <Action href="/about" secondary>
            Mein Hintergrund
          </Action>
        </div>
        <div>
          <h3>So beginnt die Zusammenarbeit</h3>
          <p>
            Im Erstgespräch klären wir Ihre Entscheidung, die verfügbaren Daten
            und Ihren Zeitplan. Anschließend erhalten Sie ein Angebot mit
            konkreten Arbeitsschritten, Ergebnisformat und Honorar.
          </p>
          <p>
            Ich begleite Ihr Projekt persönlich, vor Ort oder digital. Zum
            Abschluss besprechen wir die Ergebnisse und legen die nächsten
            Schritte fest.
          </p>
        </div>
      </section>
      <section className="wrap block columns ruled">
        <div>
          <span className="kicker">Fachwissen</span>
          <h2>Vorlagen für Ihren nächsten Termin</h2>
        </div>
        <div>
          <p>
            Der Leitfaden zur Operational Due Diligence hilft bei der
            Vorbereitung eines Werksbesuchs. Das Playbook WIN führt durch die
            Preisverhandlung mit einem OEM.
          </p>
          <Action href="/downloads" secondary>
            Zu den Downloads
          </Action>
        </div>
      </section>
      <Invitation
        title="Welche Entscheidung steht an?"
        text="Nennen Sie mir Fragestellung und Zeitrahmen. Vor dem Austausch sensibler Daten klären wir mögliche Interessenkonflikte, Vertraulichkeit und Umfang."
        action="Projekt besprechen"
      />
    </>
  );
}
