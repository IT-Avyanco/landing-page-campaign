// Shared by the hero form (client) and /api/consultation (server) so the lists cannot drift apart.
export const TIMELINES = [
  "Immediately",
  "Within 1 month",
  "1 to 3 months",
  "3 to 6 months",
  "Just exploring",
];

/**
 * "Service Required" options = the active values of the Zoho Leads pick-list (API name
 * Inquiry_Type), copied from the live CRM on 2026-11-26. `value` is what Zoho stores and is
 * sent as-is; `label` is the text Zoho displays. Update this list if the pick-list changes.
 */
export const SERVICE_OPTIONS: { value: string; label: string }[] = [
  { value: "Business Setup", label: "Business Setup" },
  { value: "Company Formation", label: "Company Formation" },
  { value: "Accounting & bookkeeping", label: "Accounting & bookkeeping" },
  { value: "VAT consultancy", label: "VAT consultancy" },
  { value: "Corporate Tax", label: "Corporate Tax" },
  { value: "E-Invoicing", label: "E-Invoicing" },
  { value: "Tax & Financial Services", label: "Tax & Financial Services" },
  { value: "Audit Services", label: "Audit Services" },
  { value: "ESR Return filing/ Others", label: "ESR Return filing/ Others" },
  { value: "AML Compliance", label: "AML / Compliance Services" },
  { value: "Bank Account Opening", label: "Bank Account Opening" },
  { value: "PRO Services", label: "Corporate PRO Services" },
  { value: "Attestation Services", label: "Attestation Services" },
  { value: "New Sales TL Renewal", label: "New Sales TL Renewal" },
  { value: "trademark registration", label: "Trademark Registration" },
  { value: "Product Registration", label: "Product Registration" },
  { value: "Golden Visa", label: "Golden Visa" },
  { value: "Golden Visa / Green Visa", label: "Golden Visa / Green Visa" },
  { value: "Freelance Visa", label: "Freelance Visa" },
  { value: "Virtual Office Ejari", label: "Virtual Office" },
  { value: "Physical Office", label: "Physical Office" },
  { value: "Smartdesk / Flexidesk", label: "Smartdesk / Flexidesk" },
  { value: "Open a Vacation Homes Rental Business", label: "Open a Vacation Homes Rental Business" },
  { value: "Food Truck Attached to our cafe", label: "Food Truck Attached to our cafe" },
  { value: "Opening Transport company branch in Duabi", label: "Opening Transport company branch in Duabi" },
  { value: "Women salon license", label: "Women salon license" },
  { value: "clinic", label: "clinic" },
  { value: "how to get license for social media influencer", label: "how to get license for social media influencer" },
  { value: "Job Seeker", label: "Job Seeker" },
  { value: "Others, please specify", label: "Others, please specify" },
];

export const SERVICES = SERVICE_OPTIONS.map((o) => o.value);
