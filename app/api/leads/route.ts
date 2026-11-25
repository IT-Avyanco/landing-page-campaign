import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { createZohoLead, zohoConfigured } from "../../lib/zoho";

const STRUCTURES = ["Mainland", "Free zone", "Offshore / international", "Not sure yet"];
const MAX_LEN = 200;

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

type Lead = {
  name: string;
  email: string;
  phone: string;
  activity: string;
  structure: string;
  tracking: Record<string, string>;
};

function validate(body: unknown): { lead?: Lead; errors?: Record<string, string> } {
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};
  const get = (k: string) => (typeof b[k] === "string" ? (b[k] as string).trim() : "");

  const lead: Lead = {
    name: get("name"),
    email: get("email"),
    phone: get("phone"),
    activity: get("activity"),
    structure: get("structure"),
    tracking: {},
  };

  // Optional attribution fields: keep only known keys, trimmed and length-capped.
  for (const k of TRACKING_KEYS) {
    const v = get(k).slice(0, 500);
    if (v) lead.tracking[k] = v;
  }

  const { tracking: _t, ...required } = lead;
  for (const [k, v] of Object.entries(required)) {
    if (!v) errors[k] = `${k} is required`;
    else if (v.length > MAX_LEN) errors[k] = `${k} must be ${MAX_LEN} characters or fewer`;
  }
  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    errors.email = "Enter a valid email address";
  }
  if (!errors.phone && !/^\+?[0-9\s\-()]{7,20}$/.test(lead.phone)) {
    errors.phone = "Enter a valid phone number";
  }
  if (!errors.structure && !STRUCTURES.includes(lead.structure)) {
    errors.structure = `structure must be one of: ${STRUCTURES.join(", ")}`;
  }

  return Object.keys(errors).length ? { errors } : { lead };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Request body must be valid JSON" }, { status: 400 });
  }

  const { lead, errors } = validate(body);
  if (!lead) {
    return Response.json({ ok: false, error: "Validation failed", errors }, { status: 422 });
  }

  const record = { id: crypto.randomUUID(), receivedAt: new Date().toISOString(), ...lead };

  // Local backup (development only: serverless hosts have a read-only filesystem).
  try {
    const dir = path.join(process.cwd(), "data");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, "leads.jsonl"), `${JSON.stringify(record)}\n`, "utf8");
  } catch (err) {
    console.warn("Local lead backup skipped:", (err as Error).message);
  }

  if (!zohoConfigured()) {
    console.warn("Zoho is not configured (missing ZOHO_* env vars); lead saved locally only.");
    return Response.json({ ok: true, id: record.id, crm: "not_configured" }, { status: 201 });
  }

  try {
    const zoho = await createZohoLead(lead);
    return Response.json(
      { ok: true, id: record.id, crm: zoho.duplicate ? "duplicate" : "created", zohoId: zoho.id },
      { status: 201 },
    );
  } catch (err) {
    console.error("Zoho CRM error", err);
    return Response.json(
      { ok: false, error: "Could not submit your details. Please try again." },
      { status: 502 },
    );
  }
}
