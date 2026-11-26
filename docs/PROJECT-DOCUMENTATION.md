# Avyanco Campaign Landpage

Landing page for Avyanco Business Consultancy LLC (UAE business setup advisory).

Stack: Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript.

## 1. What was built

| Area | Summary |
|---|---|
| Landing page | Single page: header, hero, intro, structure options (mainland / free zone / offshore), supporting sections, consultation form, footer. |
| Lead capture | Consultation forms (hero and bottom of page) post to `/api/leads` and create a Lead in Zoho CRM. |
| UTM / ad tracking | First-touch attribution (UTMs, gclid, fbclid, landing page, referrer) is captured per session and saved on the lead. |
| Live chat box | Floating "Chat with us" button (bottom-left) with a topic picker, a message form and a hand-off to Zoho SalesIQ live chat. |
| Zoho SalesIQ | Live chat widget loaded in the background and opened from our chat box. |
| Floating contact buttons | WhatsApp and Call buttons (bottom-right). |
| Analytics | Google Tag Manager, loaded only when a container ID is set. |
| Hero trust badge | Hardcoded Google rating of 4.7 (stars and wordmark). |
| Mobile polish | Smaller navbar button, smaller hero text, compact chat panel. |

## 2. Project structure

| Path | Purpose |
|---|---|
| `app/page.tsx` | All page sections, the hero, the floating WhatsApp/Call buttons |
| `app/layout.tsx` | Root layout, font, metadata, GTM, renders `<ChatWidget />` on every page |
| `app/globals.css` | Colour tokens and base typography |
| `app/ContactForm.tsx` | Consultation form (dark and card variants) and UTM capture |
| `app/ChatWidget.tsx` | Chat box: topic picker, chat message form, SalesIQ integration |
| `app/api/leads/route.ts` | `POST /api/leads`: validates consultation form, creates the Zoho lead |
| `app/api/chat/route.ts` | `POST /api/chat`: validates chat form, creates the Zoho lead |
| `app/lib/zoho.ts` | Zoho CRM client (OAuth refresh, create lead, field mapping) |
| `public/` | Images (skyline, option photos, logo) |
| `.env.example` | List of environment variables (never commit `.env.local`) |

## 3. Features in detail

### 3.1 Consultation form -> Zoho CRM
- Fields: name, email, phone, business activity, preferred structure.
- Server validates every field (required, length, email and phone format, allowed structure values).
- Creates a Lead in Zoho CRM API v7. Name is split into First/Last name. Lead Source is `Website`.
- `Preferred business structure: <value>` is stored in the standard `Description` field.
- `Business_Activity` and the tracking fields are custom fields (see 5).
- Duplicate leads from Zoho are treated as success. Zoho errors return a friendly 502 message.
- In development, leads are also appended to `data/leads.jsonl` as a local backup (skipped where the filesystem is read-only, such as serverless hosts).

### 3.2 Live chat box (`ChatWidget`)
Flow:
1. Visitor clicks **Chat with us** (bottom-left). A panel opens with a greeting.
2. Visitor picks a topic: Mainland company setup, Free zone company setup, Offshore / international structure, Visas & licensing, or Something else.
3. The pick appears as a chat bubble. The visitor can then either:
   - click **Chat live with an advisor now** (opens Zoho SalesIQ), or
   - fill the message form: name, email, phone, message.
4. The message form posts to `/api/chat`, which creates a Zoho lead. The `Description` field is:
   ```
   Live chat enquiry
   Interested in: <topic>
   Message: <what the visitor typed>
   ```
Details: closes with the x button or Escape; the message is limited to 2000 characters; attribution data from the session is attached; compact text and spacing on mobile with internal scrolling so the submit button stays reachable.

### 3.3 Zoho SalesIQ
- Script loads after the page is idle (`next/script`, `lazyOnload`) only when `NEXT_PUBLIC_SALESIQ_WIDGET_CODE` is set. Without it, the live-chat button is hidden and nothing else changes.
- SalesIQ's own floating button is hidden; our chat button opens its window through the SalesIQ JS API.
- The selected topic is passed as visitor info ("Interested in").

### 3.4 Floating buttons and layout
- Chat button: bottom-left. WhatsApp and Call: bottom-right (stacked). They no longer overlap.
- Verified at 360px wide: no horizontal scroll.

### 3.5 Hero section
- Main heading unchanged; supporting paragraphs and the disclaimer use smaller type.
- Google rating pill: coloured wordmark, **4.7**, gold stars (last star partly filled), with screen-reader text. The value is hardcoded in `app/page.tsx` and is not read from Google.

## 4. Environment variables

Set in `.env.local`. Restart the dev server after changing them.

| Variable | Purpose |
|---|---|
| `ZOHO_ACCOUNTS_URL` | Zoho accounts domain for your data centre (e.g. `https://accounts.zoho.com`) |
| `ZOHO_API_URL` | Zoho CRM API domain (use the sandbox URL for testing) |
| `ZOHO_CLIENT_ID`, `ZOHO_CLIENT_SECRET`, `ZOHO_REFRESH_TOKEN` | Zoho OAuth credentials |
| `NEXT_PUBLIC_CONTACT_NUMBER` | Call button number (digits, with country code) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp button number |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container ID |
| `NEXT_PUBLIC_SALESIQ_WIDGET_CODE` | Value after `wc=` in the SalesIQ embed snippet |
| `NEXT_PUBLIC_SALESIQ_URL` | `https://salesiq.zohopublic.com/widget` |

Variables starting with `NEXT_PUBLIC_` are visible in the browser. The `ZOHO_*` secrets stay server-side.

## 5. Zoho CRM setup checklist

Leads module fields (Setup > Modules and Fields > Leads). Names are mapped in `app/lib/zoho.ts`:

| Field API name | Type | Needed for |
|---|---|---|
| `Business_Activity` | Single line | Consultation form |
| `UTM_Source`, `UTM_Medium`, `UTM_Campaign`, `UTM_Term`, `UTM_Content` | Single line | Attribution |
| `GCLID`, `FBCLID` | Single line | Ad click IDs |
| `Landing_Page`, `Referrer` | Single line | Attribution |
| `Description` | Standard | Structure choice and chat enquiry |

Lead Source pick-list must contain `Website`. If a custom field is missing, Zoho rejects the lead with `INVALID_DATA`.

## 6. Running the project

```bash
npm install
npm run dev      # local dev server (picks another port if busy)
npm run build    # production build
```
The small Next.js badge at the bottom-left appears only in the dev server.
