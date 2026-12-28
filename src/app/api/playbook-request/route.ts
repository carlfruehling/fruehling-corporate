import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  allowPlaybookRequest,
  validatePlaybookForm,
  readSmallForm,
} from "../../../lib/playbook-spam";
import { saveLead } from "../../../lib/lead-storage";

const FROM_EMAIL = "Fruehling Corporate <kontakt@mail.fruehling-corporate.de>";
const NOTIFICATION_EMAIL =
  process.env.CONTACT_TO_EMAIL || "info@fruehling-corporate.de";
const DEFAULT_PLAYBOOK_PATH = "/medien/playbook-win.pdf";

function getPlaybookUrl(origin: string) {
  const configuredPath =
    process.env.PLAYBOOK_FILE_PATH || DEFAULT_PLAYBOOK_PATH;

  if (configuredPath === "/PLAYBOOK WIN - OEM Verhandlungen meistern.pdf")
    return new URL(DEFAULT_PLAYBOOK_PATH, origin).toString();
  if (
    configuredPath.startsWith("http://") ||
    configuredPath.startsWith("https://")
  ) {
    return configuredPath;
  }

  return new URL(configuredPath, origin).toString();
}

export async function POST(request: Request) {
  const origin = "https://advisory.fruehling-corporate.de";
  const redirect = (status: string) =>
    new NextResponse(null, {
      status: 303,
      headers: { Location: "/downloads?status=" + status + "#playbook" },
    });
  const formData = await readSmallForm(request);
  if (!formData) return redirect("playbook-validation-error");
  const lead = validatePlaybookForm(formData);
  if (!lead) return redirect("playbook-validation-error");
  const { name, email, mobilePhone, company } = lead;
  if (process.env.PREVIEW_ONLY === "1") return redirect("preview");
  try {
    if (!(await allowPlaybookRequest(request, email)))
      return redirect("playbook-rate-limited");
  } catch {
    console.error("Playbook spam protection unavailable");
    return redirect("playbook-config-error");
  }

  if (!process.env.RESEND_API_KEY) {
    return redirect("playbook-config-error");
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const playbookUrl = getPlaybookUrl(origin);

  try {
    await saveLead({
      source: "playbook_request",
      name,
      email,
      mobilePhone,
      company,
      privacyAccepted: true,
    });
  } catch (error) {
    console.error("Could not save playbook lead in Supabase", error);
  }

  try {
    const delivery = await resend.emails.send({
      from: FROM_EMAIL,
      to: [email],
      replyTo: "cfr@fruehling-corporate.de",
      subject: "Ihr Playbook ist da: Preisverhandlung mit OEMs",
      text: [
        `Guten Tag ${name},`,
        "",
        "vielen Dank für Ihr Interesse am Playbook WIN.",
        "Hier können Sie es direkt herunterladen:",
        playbookUrl,
        "",
        "Wenn Sie Fragen haben, antworten Sie einfach auf diese E-Mail.",
        "",
        "Mit freundlichen Grüßen",
        "Carl Frühling · Fruehling Corporate GmbH",
      ].join("\n"),
    });

    if (delivery.error) throw new Error("Playbook delivery failed");
    const notification = await resend.emails
      .send({
        from: FROM_EMAIL,
        to: [NOTIFICATION_EMAIL],
        replyTo: email,
        subject: `Neue Playbook-Anfrage von ${name}`,
        text: [
          `Name: ${name}`,
          `E-Mail: ${email}`,
          `Telefon: ${mobilePhone || "-"}`,
          `Unternehmen: ${company || "-"}`,
          `Playbook-Link: ${playbookUrl}`,
          "",
          "Der Versandlink wurde automatisch versendet.",
        ].join("\n"),
      })
      .catch(() => ({ error: true }));

    if (notification.error) console.error("Playbook notification failed");
    return redirect("playbook-sent");
  } catch {
    return redirect("playbook-send-error");
  }
}
