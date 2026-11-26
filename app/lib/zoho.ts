// Minimal Zoho CRM client (API v7). Server-side only: never import this in a client component.
import { SERVICE_OPTIONS } from "./consultation-options";

/**
 * Zoho field API names, checked against the live Leads module on 2026-11-26: all exist and
 * are writable through the API. Re-check if fields are renamed in Zoho.
 */
export const ZOHO_FIELDS = {
  activity: "Business_Activity", // exists in Zoho (multi-line text)
  structure: "Description", // standard Zoho field, no custom field needed
  utm_source: "utm_source", // exists in Zoho
  utm_medium: "utm_medium", // exists in Zoho
  utm_campaign: "utm_campaign", // exists in Zoho
  utm_term: "utm_term", // exists in Zoho
  utm_content: "utm_content", // exists in Zoho
  gclid: "gclid_other", // writable text field (the GCLID field is read-only in Zoho)
  fbclid: "fbclid", // exists in Zoho
  landing_page: "submitted_url", // website field, max 450
  referrer: "referral_url", // website field, max 450 (the Referrer field is read-only in Zoho)
} as const;

/**
 * Hero consultation form: which Zoho Leads field each form field is saved to.
 * - name    -> First_Name + Last_Name (split on the first space)   [standard]
 * - phone   -> Phone                                                [standard]
 * - email   -> Email                                                [standard]
 * - the three below are configurable, and each can go to several fields. "Description"
 *   needs no setup and combines its values into one note. Any other name must be an
 *   existing custom field on Leads (Setup > Modules and Fields > Leads), or Zoho rejects
 *   the lead. Inquiry_Type is a pick-list: the form only offers its live values (lib/consultation-options).
 */
export const CONSULTATION_FIELD_MAP: Record<"service" | "timeline" | "message", string[]> = {
  service: ["Description", "Inquiry_Type"], // Inquiry_Type = "Service Required" pick-list on Leads
  timeline: ["Description"],
  message: ["Description"],
};

// Lead Source pick-list values (must exist in Zoho > Leads > Lead Source).
export const LEAD_SOURCES = {
  consultation: "Landing Page", // hero "Get a Free Consultation" form
  chat: "Chat", // chat box message form
  legacy: "Landing Page", // old /api/leads form (not on the page any more)
} as const;

export function zohoConfigured() {
  return Boolean(
    process.env.ZOHO_CLIENT_ID && process.env.ZOHO_CLIENT_SECRET && process.env.ZOHO_REFRESH_TOKEN,
  );
}

let cached: { token: string; apiDomain: string; expiresAt: number } | null = null;

async function getAccessToken() {
  // Zoho limits token refreshes, so reuse the token until shortly before it expires.
  if (cached && cached.expiresAt > Date.now() + 60_000) return cached;

  const accounts = process.env.ZOHO_ACCOUNTS_URL || "https://accounts.zoho.com";
  const params = new URLSearchParams({
    grant_type: "refresh_token",
    client_id: process.env.ZOHO_CLIENT_ID!,
    client_secret: process.env.ZOHO_CLIENT_SECRET!,
    refresh_token: process.env.ZOHO_REFRESH_TOKEN!,
  });
  const res = await fetch(`${accounts}/oauth/v2/token`, { method: "POST", body: params });
  const json = await res.json();
  if (!res.ok || !json.access_token) {
    throw new Error(`Zoho token refresh failed: ${JSON.stringify(json)}`);
  }
  cached = {
    token: json.access_token,
    // ZOHO_API_URL wins so sandbox (https://crmsandbox.zoho.com) is never sent to production.
    apiDomain: process.env.ZOHO_API_URL || json.api_domain || "https://www.zohoapis.com",
    expiresAt: Date.now() + (json.expires_in ?? 3600) * 1000,
  };
  return cached;
}

type LeadInput = {
  name: string;
  email: string;
  phone: string;
  activity: string;
  structure: string;
  tracking: Record<string, string>;
};

type ChatLeadInput = {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  tracking: Record<string, string>;
};

// Live-chat lead: the visitor's free-text message goes into Zoho's standard Description field.
export async function createZohoChatLead(lead: ChatLeadInput) {
  return postLead({
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    // Only lines the visitor actually filled in; no placeholder text.
    description: [
      "Live chat enquiry",
      lead.topic && `Interested in: ${lead.topic}`,
      lead.message && `Message: ${lead.message}`,
    ]
      .filter(Boolean)
      .join("\n"),
    leadSource: LEAD_SOURCES.chat,
    tracking: lead.tracking,
  });
}

type ConsultationLeadInput = {
  name: string;
  email: string;
  phone: string;
  timeline: string;
  service: string;
  message: string;
  tracking: Record<string, string>;
};

export async function createZohoConsultationLead(lead: ConsultationLeadInput) {
  const labels = { service: "Business activity", timeline: "Planning to set up", message: "Message" } as const;
  const notes: string[] = ["Website consultation request"];
  const extra: Record<string, string> = {};
  for (const key of ["service", "timeline", "message"] as const) {
    const value = lead[key];
    if (!value) continue; // empty optional fields are left out, never filled with placeholder text
    for (const target of CONSULTATION_FIELD_MAP[key]) {
      if (target === "Description") {
        const shown = key === "service" ? (SERVICE_OPTIONS.find((o) => o.value === value)?.label ?? value) : value;
        notes.push(`${labels[key]}: ${shown}`);
      }
      else if (lead[key]) {
        extra[target] = lead[key];
      }
    }
  }
  return postLead({
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    extra,
    description: notes.join("\n"),
    leadSource: LEAD_SOURCES.consultation,
    tracking: lead.tracking,
  });
}

export async function createZohoLead(lead: LeadInput): Promise<{ id: string; duplicate: boolean }> {
  return postLead({
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    extra: { [ZOHO_FIELDS.activity]: lead.activity },
    description: `Preferred business structure: ${lead.structure}`,
    leadSource: LEAD_SOURCES.legacy,
    tracking: lead.tracking,
  });
}

async function postLead(lead: {
  name: string;
  email: string;
  phone: string;
  description: string;
  leadSource: string;
  extra?: Record<string, string>;
  tracking: Record<string, string>;
}): Promise<{ id: string; duplicate: boolean }> {
  const { token, apiDomain } = await getAccessToken();

  const parts = lead.name.trim().split(/\s+/);
  const lastName = parts.length > 1 ? parts.slice(1).join(" ") : parts[0];
  const firstName = parts.length > 1 ? parts[0] : undefined;

  const data: Record<string, string | undefined> = {
    First_Name: firstName?.slice(0, 40), // Zoho max 40
    Last_Name: lastName.slice(0, 80), // required by Zoho, max 80
    Email: lead.email,
    Phone: lead.phone,
    Lead_Source: lead.leadSource,
    ...lead.extra,
    [ZOHO_FIELDS.structure]: lead.description, // "Description"
  };
  for (const [key, value] of Object.entries(lead.tracking)) {
    const field = ZOHO_FIELDS[key as keyof typeof ZOHO_FIELDS];
    if (!field) continue;
    if (key === "landing_page" || key === "referrer") {
      // Website-type fields: Zoho rejects invalid or over-long URLs, so skip rather than cut.
      // Also drop localhost URLs (dev environment) so only real production URLs reach the CRM.
      if (value.length <= 450 && /^https?:\/\//.test(value) && !/^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?(\/|$)/.test(value)) data[field] = value;
    } else {
      data[field] = value.slice(0, 255); // text fields, max 255
    }
  }

  const res = await fetch(`${apiDomain}/crm/v7/Leads`, {
    method: "POST",
    headers: {
      Authorization: `Zoho-oauthtoken ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ data: [data] }),
  });
  const json = await res.json().catch(() => null);
  const result = json?.data?.[0];

  if (result?.code === "SUCCESS") return { id: result.details.id, duplicate: false };
  if (result?.code === "DUPLICATE_DATA") {
    return { id: result.details?.id ?? "", duplicate: true };
  }
  throw new Error(`Zoho create lead failed (${res.status}): ${JSON.stringify(json)}`);
}
