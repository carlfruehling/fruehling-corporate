import { ArrowRight } from "lucide-react";
import { Identity, Consent, Result } from "@/components/form-fields";
import { currentSite, pageMeta } from "@/lib/site";
import { selectedTopic, sites, topics } from "@/lib/navigation";

const copy = {
  corporate: [
    "Kontakt aufnehmen",
    "Schreiben Sie mir kurz, worum es geht und wie ich Sie am besten erreiche.",
  ],
  mbi: [
    "Vertraulich sprechen",
    "Für ein erstes Gespräch genügen Branche, Region und Ihre Vorstellung vom Zeitpunkt der Übergabe. Sie können den Betrieb zunächst anonym beschreiben.",
  ],
  advisory: [
    "Ihr Projekt besprechen",
    "Geht es um Industrievertrieb, eine Werksprüfung oder eine Kundenverhandlung? Schildern Sie kurz die Aufgabe und Ihren Zeitrahmen.",
  ],
  india: [
    "Discuss your project",
    "What do you manufacture, which market are you considering and what decision do you need to make? A short outline is enough.",
  ],
  engineering: [
    "Frage zum Tool",
    "Bitte beschreiben Sie Ihre Frage zur Auftragskalkulation ohne vertrauliche Daten.",
  ],
};

export async function generateMetadata() {
  const [title, description] = copy[await currentSite()];
  return pageMeta("/contact", title, description);
}

type Params = Promise<{ anliegen?: string; status?: string }>;
export default async function Contact({
  searchParams,
}: {
  searchParams: Params;
}) {
  const site = await currentSite();
  const en = site === "india";
  const { anliegen, status } = await searchParams;
  const [title, intro] = copy[site];
  return (
    <section className="wrap columns block">
      <div className="copy">
        <span className="kicker">
          {en ? "Contact" : "Kontakt"} · Carl Frühling
        </span>
        <h1 className="section-title">{title}</h1>
        <p>{intro}</p>
        <p>
          {en
            ? "Your message comes directly to me. Please leave out customer names, target names and confidential information."
            : "Ihre Nachricht erreicht mich persönlich. Bitte übermitteln Sie keine vertraulichen Unterlagen über dieses Formular."}
        </p>
        <p>
          <a href="mailto:cfr@fruehling-corporate.de">
            cfr@fruehling-corporate.de
          </a>
          <br />
          <a href="tel:+494094363116">+49 40 9436 3116</a>
        </p>
      </div>
      <div id="anfrage">
        <Result status={status} english={en} />
        {status !== "sent" && (
          <form method="post" action="/api/contact" className="fields">
            <label>
              {en ? "Topic" : "Ihr Anliegen"}
              <select name="topic" defaultValue={selectedTopic(site, anliegen)}>
                {sites[site].topics.map((key) => (
                  <option key={key} value={key}>
                    {topics[key]}
                  </option>
                ))}
              </select>
            </label>
            <Identity english={en} />
            <label>
              {en ? "Message" : "Nachricht"}
              <textarea
                name="message"
                rows={6}
                required
                minLength={5}
                maxLength={4000}
              />
            </label>
            <Consent english={en} />
            <button className="button" type="submit">
              {en ? "Send enquiry" : "Anfrage senden"}{" "}
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
