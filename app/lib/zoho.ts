// Minimal Zoho CRM client (API v7). Server-side only: never import this in a client component.

/**
 * Zoho field API names. Standard fields work out of the box.
 * Fields marked CUSTOM must exist on your Leads module (Setup > Modules and Fields > Leads),
 * otherwise Zoho rejects the request with INVALID_DATA. Rename them here to match your CRM.
 */
export const ZOHO_FIELDS = {
  activity: "Business_Activity", // CUSTOM (Single Line)
  structure: "Description", // standard Zoho field, no custom field needed
  utm_source: "UTM_Source", // CUSTOM
  utm_medium: "UTM_Medium", // CUSTOM
  utm_campaign: "UTM_Campaign", // CUSTOM
  utm_term: "UTM_Term", // CUSTOM
  utm_content: "UTM_Content", // CUSTOM
  gclid: "GCLID", // CUSTOM
  fbclid: "FBCLID", // CUSTOM
  landing_page: "Landing_Page", // CUSTOM
  referrer: "Referrer", // CUSTOM
} as const;

const LEAD_SOURCE = "Website"; // must match a Lead Source pick-list value in your CRM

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

export async function createZohoLead(lead: LeadInput): Promise<{ id: string; duplicate: boolean }> {
  const { token, apiDomain } = await getAccessToken();

  const parts = lead.name.trim().split(/\s+/);
  const lastName = parts.length > 1 ? parts.slice(1).join(" ") : parts[0];
  const firstName = parts.length > 1 ? parts[0] : undefined;

  const data: Record<string, string | undefined> = {
    First_Name: firstName,
    Last_Name: lastName, // required by Zoho
    Email: lead.email,
    Phone: lead.phone,
    Lead_Source: LEAD_SOURCE,
    [ZOHO_FIELDS.activity]: lead.activity,
    [ZOHO_FIELDS.structure]: `Preferred business structure: ${lead.structure}`,
  };
  for (const [key, value] of Object.entries(lead.tracking)) {
    const field = ZOHO_FIELDS[key as keyof typeof ZOHO_FIELDS];
    if (field) data[field] = value;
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
