import { currentSite, pageMeta } from "@/lib/site";

export function generateMetadata() {
  return pageMeta(
    "/datenschutz",
    "Datenschutzerklärung",
    "Informationen zur Verarbeitung Ihrer Daten und Ihren Rechten bei der Fruehling Corporate GmbH.",
    false,
  );
}

export default async function Privacy() {
  const site = await currentSite();
  return (
    <article className="document">
      <h1>Datenschutzerklärung</h1>
      <h2>Verantwortlicher</h2>
      <p>
        Fruehling Corporate GmbH, Sülldorfer Landstraße 227a, 22589 Hamburg,
        vertreten durch Carl Frühling. E-Mail{" "}
        <a href="mailto:info@fruehling-corporate.de">
          info@fruehling-corporate.de
        </a>
        .
      </p>
      <h2>Hosting und Verbindungsdaten</h2>
      <p>
        Vercel stellt diese Website bereit. Beim Seitenaufruf werden technisch
        erforderliche Verbindungsdaten wie IP-Adresse, Zeitpunkt, angeforderte
        URL und Browserinformationen verarbeitet. Die Auslieferung der Website
        und die Abwehr von Missbrauch liegen in unserem berechtigten Interesse
        gemäß Art. 6 Abs. 1 lit. f DSGVO.
      </p>
      <h2>Kontakt und E-Mail</h2>
      <p>
        Das Kontaktformular verarbeitet Name, E-Mail-Adresse, Anliegen,
        Nachricht und Ihre Einwilligung zur Bearbeitung Ihrer Anfrage.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. a DSGVO. Ohne die erforderlichen
        Angaben ist die Nutzung des Formulars nicht möglich. Alternativ
        erreichen Sie uns telefonisch oder per E-Mail.
      </p>
      <p>
        Bei direktem Kontakt zur Vorbereitung oder Durchführung eines Vertrags
        mit Ihnen gilt Art. 6 Abs. 1 lit. b DSGVO. Sonstige geschäftliche
        Korrespondenz bearbeiten wir auf Grundlage unseres berechtigten
        Interesses an der Beantwortung von Anfragen gemäß Art. 6 Abs. 1 lit. f
        DSGVO.
      </p>
      {site === "advisory" && (
        <>
          <h2>Anforderung des Playbooks</h2>
          <p>
            Für die Zusendung verarbeiten wir Ihren Namen, Ihre E-Mail-Adresse
            und Ihre Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO. Angaben zu
            Unternehmen und Telefon sind freiwillig. Es erfolgt keine
            automatische Anmeldung zu einem Newsletter.
          </p>
        </>
      )}
      <h2>Empfänger und Verarbeitung</h2>
      <p>
        Für den Versand der Formularnachrichten setzen wir Resend ein. Die
        Angaben aus dem Formular werden mit Zeitpunkt und Herkunft in einer bei
        Supabase betriebenen Datenbank dokumentiert. Eingehende E-Mails werden
        über Spaceship an das von der Geschäftsführung genutzte Postfach
        weitergeleitet.
      </p>
      <p>
        Beim Einsatz externer Dienstleister kann es zur Verarbeitung außerhalb
        des Europäischen Wirtschaftsraums, insbesondere in den USA, kommen.
        Informationen zu den eingesetzten Dienstleistern und den jeweils
        anwendbaren Garantien können Sie über die oben genannte Adresse
        anfordern.
      </p>
      <h2>Schutz vor Missbrauch</h2>
      <p>
        Zur Vermeidung automatisierter Einsendungen prüfen wir ein verborgenes
        Formularfeld und begrenzen die Anzahl der Anfragen. Dazu werden aus
        IP-Adresse und E-Mail-Adresse pseudonymisierte Kennungen gebildet. Die
        Zähler gelten jeweils für eine Stunde und werden nach Ablauf bei
        nachfolgenden Anfragen bereinigt. Rechtsgrundlage ist Art. 6 Abs. 1 lit.
        f DSGVO.
      </p>
      <h2>Speicherdauer</h2>
      <p>
        Maßgeblich sind die Dauer der Bearbeitung, der erforderliche Nachweis
        der Einwilligung sowie gesetzliche Aufbewahrungsfristen und die
        Geltendmachung oder Abwehr von Ansprüchen. Entfallen diese Zwecke und
        Pflichten, sind die Daten zu löschen.
      </p>
      <h2>Cookies und externe Inhalte</h2>
      <p>
        Die Website bindet Schriftarten lokal ein und verwendet keine
        Marketing-Cookies oder Analysewerkzeuge. Ein Dateiupload ist nicht
        vorgesehen.
      </p>
      <h2>Ihre Rechte</h2>
      <p>
        Sie können eine Einwilligung jederzeit mit Wirkung für die Zukunft
        widerrufen. Die Rechtmäßigkeit der vorherigen Verarbeitung bleibt
        unberührt. Sie haben nach Maßgabe der gesetzlichen Voraussetzungen
        Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung der
        Verarbeitung und Datenübertragbarkeit.
      </p>
      <p>
        Sie können einer Verarbeitung auf Grundlage berechtigter Interessen aus
        Gründen widersprechen, die sich aus Ihrer besonderen Situation ergeben.
        Wenden Sie sich dafür an die oben genannte Adresse.
      </p>
      <p>
        Sie können sich bei einer Datenschutzaufsichtsbehörde beschweren,
        beispielsweise beim Hamburgischen Beauftragten für Datenschutz und
        Informationsfreiheit.
      </p>
    </article>
  );
}
