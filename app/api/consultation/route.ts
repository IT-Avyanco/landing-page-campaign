import { createZohoConsultationLead, zohoConfigured } from "../../lib/zoho";
import { SERVICES, TIMELINES } from "../../lib/consultation-options";

const TRACKING_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
  "landing_page",
  "referrer",
] as const;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Request body must be valid JSON" }, { status: 400 });
  }
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const get = (k: string) => (typeof b[k] === "string" ? (b[k] as string).trim() : "");

  const name = get("name");
  const email = get("email");
  const phone = get("phone");
  const timeline = get("timeline");
  const service = get("service");
  const message = get("message");

  const errors: Record<string, string> = {};
  if (!name || name.length > 120) errors.name = "Enter your name";
  if (!/^\+?[0-9\s\-()]{7,20}$/.test(phone)) errors.phone = "Enter a valid phone number";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 100) errors.email = "Enter a valid email address";
  if (!TIMELINES.includes(timeline)) errors.timeline = "Select when you plan to set up your business";
  if (!SERVICES.includes(service)) errors.service = "Select a service";
  if (message.length > 2000) errors.message = "Message must be 2000 characters or fewer";
  if (Object.keys(errors).length) {
    return Response.json({ ok: false, error: "Validation failed", errors }, { status: 422 });
  }

  const tracking: Record<string, string> = {};
  for (const k of TRACKING_KEYS) {
    const v = get(k).slice(0, 500);
    if (v) tracking[k] = v;
  }

  if (!zohoConfigured()) {
    console.warn("Zoho is not configured; consultation lead not sent.");
    return Response.json({ ok: true, crm: "not_configured" }, { status: 201 });
  }

  try {
    const zoho = await createZohoConsultationLead({ name, email, phone, timeline, service, message, tracking });
    return Response.json({ ok: true, crm: zoho.duplicate ? "duplicate" : "created" }, { status: 201 });
  } catch (err) {
    console.error("Zoho CRM consultation error", err);
    return Response.json({ ok: false, error: "Could not submit your details. Please try again." }, { status: 502 });
  }
}
