import { currentSite, pageMeta } from "@/lib/site";

export async function generateMetadata() {
  const site: string = await currentSite();
  return pageMeta(
    "/datenschutz",
    site === "india" ? "Privacy notice" : "Datenschutzerklärung",
    site === "india"
      ? "Information on processing and data protection rights."
      : "Informationen zur Verarbeitung Ihrer Daten und Ihren Rechten bei der Fruehling Corporate GmbH.",
    false,
  );
}
export default async function Privacy() {
  const site: string = await currentSite();
  const en = site === "india";
  return (
    <article className="document">
      <h1>{en ? "Privacy notice" : "Datenschutzerklärung"}</h1>
      <h2>{en ? "Controller and contact" : "Verantwortlicher und Kontakt"}</h2>
      <p>
        Fruehling Corporate GmbH, Sülldorfer Landstraße 227a, 22589 Hamburg,{" "}
        {en
          ? "Germany, represented by Managing Director"
          : "Deutschland, vertreten durch Geschäftsführer"}{" "}
        Carl Frühling.
        <br />
        <a href="mailto:info@fruehling-corporate.de">
          info@fruehling-corporate.de
        </a>{" "}
        · <a href="tel:+494094363116">+49 40 9436 3116</a>
      </p>
      {en ? (
        <EnglishNotice />
      ) : (
        <>
          <h2>Besuch unserer Website</h2>
          <p>
            Unser Hostinganbieter Vercel verarbeitet beim Abruf insbesondere
            Ihre IP-Adresse, Zeitpunkt, angeforderte Adresse, Browser- und
            Geräteinformationen sowie den Antwortstatus. Diese Daten sind für
            die Auslieferung, Fehleranalyse und Abwehr von Angriffen
            erforderlich. Darin liegt unser berechtigtes Interesse nach Art. 6
            Abs. 1 Buchst. f DSGVO. Verbindungsdaten fallen für die Dauer des
            Abrufs an. Bei Störungen oder Angriffen richtet sich die weitere
            Aufbewahrung von Protokollen nach der erforderlichen Dauer der
            Aufklärung und Beweissicherung.
          </p>
          <h2>Cookies und externe Inhalte</h2>
          <p>
            Wir laden Schriften und Bilder von dieser Website. Wir setzen hier
            keine Werbe- oder Analyse-Cookies ein und erstellen keine
            Nutzungsprofile. Soweit ein Zugriff auf Ihr Endgerät für die
            ausdrücklich gewünschte Bereitstellung des Dienstes unbedingt
            erforderlich ist, richtet er sich nach § 25 Abs. 2 Nr. 2 TDDDG.
          </p>
          {site === "advisory" && (
            <p>
              Der LinkedIn-Beitrag ist als externer Link eingebunden. Erst wenn
              Sie den Link öffnen, ruft Ihr Browser die Seite von LinkedIn ab.
              Dabei erhält der Anbieter insbesondere Ihre IP-Adresse und
              Browserdaten. Bei einer bestehenden Anmeldung kann LinkedIn den
              Besuch Ihrem Konto zuordnen. Weitere Informationen enthält die{" "}
              <a href="https://www.linkedin.com/legal/privacy-policy">
                Datenschutzrichtlinie von LinkedIn
              </a>
              .
            </p>
          )}
          {site === "engineering" && (
            <p>
              Das Produktions-Profit-Tool ist eine gesonderte Anwendung. Auf
              dieser Seite werden keine Kalkulationsdaten abgefragt.
            </p>
          )}
          <h2>Kontaktformular</h2>
          <p>
            Wir verwenden Ihren Namen, Ihre E-Mail-Adresse, das gewählte
            Anliegen und Ihre Nachricht, um Ihre Anfrage zuzuordnen und zu
            beantworten. Mit dem Absenden dokumentieren wir auch Ihre
            Einwilligung, den Zeitpunkt und den Ursprung der Anfrage. Grundlage
            ist Art. 6 Abs. 1 Buchst. a DSGVO. Die Angaben sind freiwillig. Ohne
            die Pflichtangaben und Ihre Einwilligung können wir das Formular
            nicht verarbeiten. Sie können uns auch direkt anrufen oder eine
            E-Mail schreiben.
          </p>
          {site === "advisory" && (
            <>
              <h2>Leitfaden und Playbook</h2>
              <p>
                Für den direkten PDF-Abruf des Leitfadens benötigen Sie kein
                Formular. Dabei entstehen die oben genannten Verbindungsdaten.
                Wenn Sie das Playbook per E-Mail anfordern, verwenden wir auf
                Grundlage Ihrer Einwilligung Ihren Namen und Ihre E-Mail-Adresse
                für die Zustellung und die interne Dokumentation Ihrer
                Anforderung. Unternehmen und Telefonnummer können Sie zur
                Zuordnung freiwillig angeben. Ohne Name, E-Mail-Adresse und
                Einwilligung ist kein Formularversand möglich. Eine
                Newsletter-Anmeldung oder Einwilligung in Werbeanrufe ist damit
                nicht verbunden.
              </p>
            </>
          )}
          <h2>Telefon, E-Mail und geschäftliche Anfragen</h2>
          <p>
            Wir verarbeiten Ihre Kontaktdaten und den Gesprächs- oder
            Nachrichteninhalt. Geht es um einen Vertrag mit Ihnen oder um
            vorvertragliche Schritte auf Ihren Wunsch, gilt Art. 6 Abs. 1
            Buchst. b DSGVO. Bei sonstiger Korrespondenz, insbesondere mit
            Ansprechpartnern eines Unternehmens, ist unser berechtigtes
            Interesse die sachgerechte Bearbeitung der geschäftlichen Anfrage
            nach Art. 6 Abs. 1 Buchst. f DSGVO.
          </p>
          <h2>Schutz der Formulare vor Missbrauch</h2>
          <p>
            Wir prüfen ein verborgenes Formularfeld und begrenzen wiederholte
            Einsendungen. Dazu bilden wir aus IP-Adresse und E-Mail-Adresse
            getrennte pseudonymisierte Kennungen. Die zugehörigen Zähler gelten
            eine Stunde und werden nach Ablauf bei weiteren Anfragen bereinigt.
            Bei Überschreitung kann der Versand vorübergehend blockiert sein.
            Unser berechtigtes Interesse ist der Schutz vor Spam und Überlastung
            nach Art. 6 Abs. 1 Buchst. f DSGVO.
          </p>
          <h2>Wer erhält Ihre Angaben?</h2>
          <p>
            Die Geschäftsführung bearbeitet Ihre Anfrage. Für das Hosting nutzen
            wir Vercel, für die Speicherung der Formulardaten und der
            Missbrauchszähler Supabase. Resend übermittelt die
            Formularnachrichten und gegebenenfalls angeforderte Links per
            E-Mail. Spaceship leitet eingehende E-Mails an das von der
            Geschäftsführung genutzte Postfach weiter. Auch der Betreiber dieses
            Postfachs verarbeitet dabei die Nachrichten.
          </p>
          <h2>Verarbeitung außerhalb des Europäischen Wirtschaftsraums</h2>
          <p>
            Bei Hosting, Datenbankbetrieb, Support oder E-Mail-Verkehr kann es
            insbesondere zu einer Verarbeitung in den USA kommen. Für
            Übermittlungen an entsprechend zertifizierte US-Empfänger kann der
            Angemessenheitsbeschluss der EU-Kommission zum EU-US Data Privacy
            Framework nach Art. 45 DSGVO gelten. Ist kein
            Angemessenheitsbeschluss anwendbar, kommen insbesondere
            EU-Standardvertragsklauseln nach Art. 46 Abs. 2 Buchst. c DSGVO mit
            gegebenenfalls ergänzenden Schutzmaßnahmen in Betracht. Auskunft
            über die im Einzelfall geltende Grundlage und eine Kopie der
            Garantien erhalten Sie über die oben genannte Kontaktadresse.
          </p>
          <h2>Wie lange bleiben Daten gespeichert?</h2>
          <p>
            Für gewöhnliche Anfragen ist der Abschluss der Bearbeitung
            maßgeblich. Bei einem Widerruf entfällt die weitere Verarbeitung
            aufgrund der Einwilligung. Nachweise der Einwilligung dürfen wir
            aufbewahren, soweit dies zur Erfüllung unserer Nachweispflichten
            erforderlich ist (Art. 6 Abs. 1 Buchst. c und Art. 7 Abs. 1 DSGVO).
            Für gesetzlich aufzubewahrende Handelsbriefe gilt grundsätzlich eine
            Frist von sechs Jahren ab Ende des Kalenderjahrs des Empfangs oder
            Versands (§ 257 HGB, Art. 6 Abs. 1 Buchst. c DSGVO).
          </p>
          <p>
            Soweit zur Geltendmachung oder Abwehr konkreter Ansprüche
            erforderlich, bewahren wir relevante Unterlagen im berechtigten
            Interesse bis zum Ablauf der maßgeblichen Verjährungsfrist oder
            Abschluss des Verfahrens auf (Art. 6 Abs. 1 Buchst. f DSGVO).
            Entfallen die Zwecke und Aufbewahrungspflichten, sind die Daten zu
            löschen.
          </p>
          <h2>Ihre Rechte und Widerruf</h2>
          <p>
            Sie können eine erteilte Einwilligung jederzeit mit Wirkung für die
            Zukunft widerrufen, etwa per E-Mail an{" "}
            <a href="mailto:info@fruehling-corporate.de">
              info@fruehling-corporate.de
            </a>
            . Die Rechtmäßigkeit der vorherigen Verarbeitung bleibt unberührt.
          </p>
          <p>
            Nach Maßgabe der Art. 15 bis 20 DSGVO können Sie Auskunft und eine
            Kopie Ihrer Daten, Berichtigung, Löschung, Einschränkung der
            Verarbeitung sowie Datenübertragbarkeit verlangen. Wir treffen keine
            ausschließlich automatisierten Entscheidungen mit rechtlicher oder
            ähnlich erheblicher Wirkung im Sinne von Art. 22 DSGVO.
          </p>
          <aside className="tint">
            <h2>Widerspruch nach Art. 21 DSGVO</h2>
            <p>
              Bei einer Verarbeitung aufgrund berechtigter Interessen können Sie
              aus Gründen Ihrer besonderen Situation jederzeit widersprechen.
              Wir verarbeiten die betroffenen Daten dann nur bei nachweisbaren
              zwingenden überwiegenden Gründen oder zur Geltendmachung, Ausübung
              oder Verteidigung von Rechtsansprüchen weiter. Einer Verarbeitung
              für Direktwerbung können Sie jederzeit ohne Begründung
              widersprechen. Eine Nachricht an die oben genannte Adresse genügt.
            </p>
          </aside>
          <h2>Beschwerderecht</h2>
          <p>
            Nach Art. 77 DSGVO können Sie sich an eine Aufsichtsbehörde wenden,
            insbesondere an Ihrem gewöhnlichen Aufenthaltsort, Ihrem
            Arbeitsplatz oder am Ort des vermuteten Verstoßes. In Hamburg
            erreichen Sie den Hamburgischen Beauftragten für Datenschutz und
            Informationsfreiheit über das{" "}
            <a href="https://datenschutz-hamburg.de/service-information/beschwerde-oder-hinweis-einreichen/beschwerde-einreichen-allgemein">
              Beschwerdeformular der Behörde
            </a>
            .
          </p>
        </>
      )}
    </article>
  );
}
function EnglishNotice() {
  return (
    <>
      <h2>Visiting this website</h2>
      <p>
        Vercel processes your IP address, time, requested URL, browser and
        device information and response status to deliver this site, diagnose
        faults and protect against attacks. These are our legitimate interests
        under Article 6(1)(f) GDPR. Connection data are needed for the request.
        Incident logs may be retained for investigation and evidence until the
        incident is resolved.
      </p>
      <p>
        Fonts and images are hosted locally. We use no marketing or analytics
        cookies and do not profile visitors. Strictly necessary device access
        for the service you request falls under section 25(2)(2) TDDDG.
      </p>
      <h2>Enquiries and security</h2>
      <p>
        With your consent under Article 6(1)(a) GDPR, we use your name, email,
        topic and message to answer your enquiry and record its source, time and
        consent. The form requires these details. You can instead contact us by
        email or phone. For direct enquiries we process contact details and
        correspondence under Article 6(1)(b) GDPR for a contract with you or
        steps you request beforehand, or Article 6(1)(f) for our legitimate
        interest in responding to other business enquiries.
      </p>
      <p>
        To prevent spam and overload under Article 6(1)(f), we check a hidden
        field and limit submissions using pseudonymous identifiers derived from
        IP and email addresses. Counters expire after one hour and are cleared
        on subsequent requests.
      </p>
      <h2>Recipients and international transfers</h2>
      <p>
        Management handles enquiries. Supabase stores form data and abuse
        counters. Resend transmits form messages. Spaceship forwards incoming
        email to management&apos;s mailbox provider. Hosting, support and email may
        involve processing outside the EEA, particularly in the United States.
        Where applicable, transfers may rely on an adequacy decision under
        Article 45, including the EU-US Data Privacy Framework for certified
        recipients, or safeguards under Article 46 such as EU standard
        contractual clauses and supplementary measures. Contact us for the
        applicable mechanism and copies of safeguards.
      </p>
      <h2>Retention and your rights</h2>
      <p>
        We need your enquiry until it is resolved. Longer retention may be
        necessary for consent records and statutory obligations under Articles
        6(1)(c) and 7(1), including six years from the end of the relevant
        calendar year for qualifying business correspondence under section 257
        HGB, or for our legitimate interest in legal claims until limitation
        periods or proceedings end. Data must be deleted when these grounds
        cease.
      </p>
      <p>
        You may withdraw consent at any time using the contact details above
        without affecting prior lawful processing. Subject to Articles 15–20
        GDPR you may request access, a copy, correction, erasure, restriction or
        portability. There is no solely automated decision with legal or
        similarly significant effects under Article 22.
      </p>
      <aside className="tint">
        <h2>Right to object under Article 21</h2>
        <p>
          You may object to processing based on legitimate interests for reasons
          relating to your particular situation. Processing then stops unless
          compelling overriding grounds or legal claims justify it. You may
          always object to direct marketing without giving reasons.
        </p>
      </aside>
      <p>
        Under Article 77 you can complain to a supervisory authority, including
        where you live or work, where the alleged infringement occurred or to
        the{" "}
        <a href="https://datenschutz-hamburg.de/service-information/beschwerde-oder-hinweis-einreichen">
          Hamburg Commissioner for Data Protection and Freedom of Information
        </a>
        .
      </p>
    </>
  );
}
