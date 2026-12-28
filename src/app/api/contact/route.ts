import { NextResponse } from "next/server";
import { Resend } from "resend";
import { saveLead } from "../../../lib/lead-storage";
import {
  siteFromHost,
  sites,
  topics,
  selectedTopic,
} from "../../../lib/navigation";
import {
  allowPlaybookRequest,
  readSmallForm,
  validatePlaybookForm,
} from "../../../lib/playbook-spam";

export async function POST(request: Request) {
  const site = siteFromHost(request.headers.get("host"));
  const form = await readSmallForm(request);
  const requested = String(form?.get("topic") ?? "");
  const topic = selectedTopic(site, requested);
  const redirect = (status: string) =>
    new NextResponse(null, {
      status: 303,
      headers: {
        Location:
          "/contact?status=" + status + "&anliegen=" + topic + "#anfrage",
      },
    });
  if (!form || (requested && requested !== topic))
    return redirect("validation-error");
  const identity = validatePlaybookForm(form);
  const message = String(form.get("message") ?? "").trim();
  if (
    !identity ||
    message.length < 5 ||
    message.length > 4000 ||
    message.includes("\0")
  ) {
    return redirect("validation-error");
  }
  if (process.env.PREVIEW_ONLY === "1") return redirect("preview");
  if (!process.env.RESEND_API_KEY) return redirect("config-error");
  const { name, email } = identity;
  try {
    if (!(await allowPlaybookRequest(request, email, "contact")))
      return redirect("rate-limited");
  } catch {
    return redirect("config-error");
  }
  const subject = sites[site].brand + " · " + topics[topic];
  try {
    await saveLead({
      source: "contact",
      name,
      email,
      message: subject + "\n\n" + message,
      privacyAccepted: true,
    });
  } catch {
    console.error("Contact lead storage unavailable");
  }
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const delivery = await resend.emails.send({
      from: "Fruehling Corporate <kontakt@mail.fruehling-corporate.de>",
      to: [process.env.CONTACT_TO_EMAIL || "info@fruehling-corporate.de"],
      replyTo: email,
      subject: subject + " · " + name,
      text: ["Name: " + name, "E-Mail: " + email, subject, "", message].join(
        "\n",
      ),
    });
    return redirect(delivery.error ? "send-error" : "sent");
  } catch {
    return redirect("send-error");
  }
}
