import Link from "next/link";

export function Identity() {
  return (
    <>
      <div hidden aria-hidden="true">
        <label>
          Bitte leer lassen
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
        E-Mail-Adresse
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

export function Consent({ playbook = false }: { playbook?: boolean }) {
  return (
    <label className="consent">
      <input type="checkbox" name="privacyAccepted" value="yes" required />
      <span>
        Ich willige ein, dass die Fruehling Corporate GmbH meine Angaben{" "}
        {playbook
          ? "zum Versand des Playbooks"
          : "zur Bearbeitung meiner Anfrage"}{" "}
        verarbeitet. Ich kann die Einwilligung jederzeit für die Zukunft
        widerrufen.{" "}
        <Link
          prefetch={false}
          href="/datenschutz"
          target="_blank"
          rel="noopener noreferrer"
        >
          Datenschutzerklärung
        </Link>
      </span>
    </label>
  );
}

export function Result({ status }: { status?: string }) {
  if (typeof status !== "string" || !status) return null;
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
