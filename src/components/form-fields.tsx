import Link from "next/link";

export function Identity({ english = false }: { english?: boolean }) {
  return (
    <>
      <div hidden aria-hidden="true">
        <label>
          {english ? "Leave empty" : "Bitte leer lassen"}
          <input name="companyWebsite" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label>
        Name
        <input
          name="name"
          autoComplete="name"
          minLength={2}
          maxLength={100}
          required
        />
      </label>
      <label>
        {english ? "Email address" : "E-Mail-Adresse"}
        <input
          type="email"
          name="email"
          autoComplete="email"
          maxLength={254}
          required
        />
      </label>
    </>
  );
}

export function Consent({
  playbook = false,
  english = false,
}: {
  playbook?: boolean;
  english?: boolean;
}) {
  return (
    <label className="consent">
      <input type="checkbox" name="privacyAccepted" value="yes" required />
      <span>
        {english ? (
          "I consent to Fruehling Corporate GmbH processing my details to respond to my enquiry. I can withdraw my consent at any time with effect for the future. "
        ) : (
          <>
            Ich willige ein, dass die Fruehling Corporate GmbH meine Angaben{" "}
            {playbook
              ? "zum Versand des Playbooks"
              : "zur Bearbeitung meiner Anfrage"}{" "}
            verarbeitet. Ich kann die Einwilligung jederzeit für die Zukunft
            widerrufen.{" "}
          </>
        )}
        <Link
          prefetch={false}
          href="/datenschutz"
          target="_blank"
          rel="noopener noreferrer"
        >
          {english ? "Privacy notice" : "Datenschutzerklärung"}
        </Link>
      </span>
    </label>
  );
}

export function Result({
  status,
  english = false,
}: {
  status?: string;
  english?: boolean;
}) {
  if (typeof status !== "string" || !status) return null;
  if (english) {
    const messages: Record<string, string> = {
      sent: "Thank you. Your enquiry has been sent.",
      preview: "Local preview. No details were stored and no email was sent.",
      "validation-error": "Check your details and confirm your consent.",
      "rate-limited": "Too many requests. Please try again in an hour.",
    };
    return (
      <p className="notice" role={status === "sent" ? "status" : "alert"}>
        {Object.hasOwn(messages, status)
          ? messages[status]
          : "Your message could not be sent. Please email cfr@fruehling-corporate.de directly."}
      </p>
    );
  }
  if (status === "sent" || status === "playbook-sent")
    return (
      <p className="notice" role="status">
        {status === "sent"
          ? "Vielen Dank. Ihre Anfrage wurde versendet."
          : "Das Playbook wurde per E-Mail verschickt. Bitte prüfen Sie auch Ihren Spamordner."}
      </p>
    );
  const reason = status.endsWith("validation-error")
    ? "Bitte prüfen Sie die Eingaben und bestätigen Sie die Einwilligung."
    : status.endsWith("rate-limited")
      ? "Zu viele Anfragen. Bitte versuchen Sie es in einer Stunde erneut."
      : status === "preview"
        ? "Lokale Vorschau. Es wurden keine Daten gespeichert und keine E-Mails versendet."
        : "Die Anfrage konnte nicht versendet werden. Bitte schreiben Sie direkt an cfr@fruehling-corporate.de.";
  return (
    <p className="notice" role="alert">
      {reason}
    </p>
  );
}
