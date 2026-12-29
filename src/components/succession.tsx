import Image from "next/image";
import { Action, Facts, Invitation, Steps } from "./content";

export function Succession() {
  return (
    <>
      <section className="letter wrap">
        <div>
          <span className="kicker">
            Unternehmensnachfolge in Norddeutschland
          </span>
          <h1>
            Wer führt Ihr
            <br />
            Lebenswerk <em>weiter?</em>
          </h1>
          <p>
            Ich bin Carl Frühling, Maschinenbauingenieur und Unternehmer aus
            Hamburg. Ich suche einen Betrieb, den ich persönlich übernehme und
            mit den Menschen vor Ort weiterentwickle.
          </p>
          <div className="actions">
            <Action topic="nachfolge">Vertraulich sprechen</Action>
            <Action href="#suchprofil" secondary>
              Mein Suchprofil
            </Action>
          </div>
        </div>
        <figure>
          <Image
            src="/medien/carl.webp"
            alt="Carl Frühling, Inhaber und Geschäftsführer der Fruehling Corporate GmbH"
            width={960}
            height={1443}
            sizes="(max-width:740px) 88vw, 35vw"
            loading="eager"
            fetchPriority="high"
          />
          <figcaption>
            Carl Frühling <span>Inhaber &amp; Geschäftsführer</span>
          </figcaption>
        </figure>
      </section>
      <section id="suchprofil" className="block dark">
        <div className="wrap columns">
          <div>
            <span className="kicker">Mein Suchprofil</span>
            <h2>
              Was soll bleiben,
              <br />
              <em>was darf sich ändern?</em>
            </h2>
            <p>
              Sie wissen am besten, worauf Ihre Kunden sich seit Jahren
              verlassen. Ich möchte von Ihnen erfahren, was den Betrieb ausmacht
              und wo Sie Chancen für die nächste Generation sehen.
            </p>
            <Action topic="vorstellung" secondary>
              Unternehmen vorstellen
            </Action>
          </div>
          <Facts
            rows={[
              [
                "Region",
                "Hamburg, Schleswig-Holstein und angrenzendes Norddeutschland",
              ],
              [
                "Geschäft",
                "Etabliertes B2B-Geschäft mit eigener Fertigung oder technischem Service",
              ],
              [
                "Branchen",
                "Maschinenbau, Automatisierung, Mess- und Prüftechnik, Metallverarbeitung, Medizintechnik und Instandhaltung",
              ],
              [
                "Übernahme",
                "Mehrheit bis vollständiger Erwerb durch die Fruehling Corporate GmbH. Ich übernehme persönlich die Geschäftsführung.",
              ],
              [
                "Perspektive",
                "Langfristige Weiterführung am Standort mit der bestehenden Belegschaft",
              ],
            ]}
          />
        </div>
      </section>
      <section className="wrap block portrait">
        <span className="kicker">Über mich</span>
        <h2>Vom Maschinenbau zur Werkleitung.</h2>
        <p>
          Nach dem Maschinenbaustudium an der TU München und meiner Masterarbeit
          am MIT führte mich mein Weg zu Webasto. In Pune, Indien, leitete ich
          ein Werk, das von rund 60 auf über 300 Beschäftigte wuchs. Später
          verantwortete ich weltweit Kundenbeziehungen in der
          Automobilindustrie.
        </p>
        <p>
          Heute vertrete ich den indischen Automobilzulieferer Rane Group in
          ganz Europa. Mit der Fruehling Corporate GmbH suche ich einen Betrieb,
          den ich langfristig als Unternehmer vor Ort führen möchte.
        </p>
        <Action href="/about" secondary>
          Mein persönlicher Hintergrund
        </Action>
      </section>
      <div className="tint">
        <Steps
          id="nachfolge"
          title="Eine Übergabe in Ihrem Tempo."
          rows={[
            [
              "Vertraulich kennenlernen",
              "Wir besprechen Ihre Vorstellungen, den Zeitrahmen und die Frage, welche Rolle Sie künftig im Betrieb haben möchten.",
            ],
            [
              "Den Betrieb verstehen",
              "Nach einer Vertraulichkeitsvereinbarung lerne ich die Abläufe bei einem Besuch kennen. Gemeinsam klären wir, wer zu welchem Zeitpunkt einbezogen wird.",
            ],
            [
              "Die Übernahme vorbereiten",
              "Wenn die Ziele zusammenpassen, stimmen wir die Eckpunkte ab. Es folgen die sorgfältige Prüfung, die Klärung der Finanzierung und die Vertragsverhandlungen.",
            ],
            [
              "Verantwortung übergeben",
              "Wir planen die Einarbeitung und die Gespräche mit Belegschaft, Kunden und Lieferanten gemeinsam. Ich übernehme die operative Leitung.",
            ],
          ]}
        />
      </div>
      <section id="fragen" className="wrap block columns">
        <div>
          <span className="kicker">Häufige Fragen</span>
          <h2>Vor dem ersten Gespräch</h2>
        </div>
        <div>
          <details open>
            <summary>Welche Informationen benötigen Sie?</summary>
            <p>
              Für den Anfang reichen Branche, Region und ein grober Zeitrahmen.
              Den Namen Ihres Unternehmens und finanzielle Details können Sie
              zunächst für sich behalten.
            </p>
          </details>
          <details>
            <summary>Kann ich nach der Übergabe mitwirken?</summary>
            <p>
              Ja. Ob und wie lange Sie die Übergabe begleiten, vereinbaren wir
              gemeinsam. Wichtig ist mir, dass für die Mitarbeiter jederzeit
              klar ist, wer Entscheidungen trifft.
            </p>
          </details>
          <details>
            <summary>Wie gehen Sie mit Mitarbeitern und Standort um?</summary>
            <p>
              Ich möchte das Wissen im Betrieb halten. Bevor ich Abläufe
              verändere, möchte ich von den Mitarbeitern erfahren, was sich
              bewährt hat und wo sie Unterstützung brauchen.
            </p>
          </details>
          <details>
            <summary>Arbeiten Sie mit M&amp;A-Beratern zusammen?</summary>
            <p>
              Gerne. Schicken Sie mir zunächst ein anonymisiertes Kurzprofil
              über den Kontaktweg „Ein Unternehmen vorstellen“. Ich prüfe es für
              eine eigene Übernahme.
            </p>
          </details>
        </div>
      </section>
      <Invitation
        title="Wann passt ein Gespräch?"
        text="Ihre Nachricht erreicht mich persönlich. Teilen Sie mir gerne mit, wann und auf welchem Weg ich Sie diskret erreichen kann."
        action="Nachfolge besprechen"
      />
    </>
  );
}
