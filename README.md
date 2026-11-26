# Avyanco Landing Page

Landing page for Avyanco Business Consultancy LLC: UAE business setup advisory.
Built with Next.js (App Router), React and Tailwind CSS v4. The lead form posts to a
Next.js API route that creates a Lead in Zoho CRM.

> This project uses a newer Next.js than most documentation. Check
> `node_modules/next/dist/docs/` before changing framework-level code.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000 (Next picks another port if it is busy)
npm run build    # production build
```

## Project structure

| Path | Purpose |
|---|---|
| `app/page.tsx` | Page content and all sections, plus the SVG illustrations |
| `app/layout.tsx` | Root layout, Inter font, page metadata |
| `app/globals.css` | Colour tokens and base typography |
| `app/ContactForm.tsx` | Lead form (client component) and UTM capture |
| `app/api/leads/route.ts` | `POST /api/leads`: validation and storage |
| `app/lib/zoho.ts` | Zoho CRM client and field mapping |
| `app/icon.png`, `app/apple-icon.png` | Favicons (from campaign.avyanco.com) |
| `public/logo-white.webp` | White logo used on the navy header |

---

## Colours

The palette follows avyanco.com. Tokens live in `app/globals.css` as CSS variables and are
exposed to Tailwind (for example `bg-gulf`, `text-muted`).

| Token | Hex | Tailwind class | Used for |
|---|---|---|---|
| Navy (`--gulf`) | `#0a2540` | `bg-gulf`, `text-gulf` | Header, hero, consultation section, headings |
| Navy mid (`--sea`) | `#122b4f` | `bg-sea` | "What you receive" section background |
| Navy soft | `#1e3a66` | `fill-[#1e3a66]` (literal) | Illustration circles |
| Accent red (`--brass`) | `#c11f1f` | `bg-brass`, `border-brass`, `text-brass` | CTA buttons, card top edge, FAQ "+" icon, flags |
| Accent deep (`--accent-deep`) | `#a81e1e` | `hover:bg-accent-deep` | Button hover |
| Sky (`--sky`) | `#5896b8` | `text-sky`, `border-sky`, `bg-[#5896b8]` | Checklist dashes, form focus line, illustration highlights |
| Page background (`--limestone`) | `#f7f8fa` | `bg-limestone` | Intro section, FAQ prompt box |
| Card grey | `#f6f7f9` (border `#e6e8ee`) | literal | Business option cards |
| White (`--paper`) | `#ffffff` | `bg-paper` | Cards, intro and FAQ sections |
| Body text (`--body`) | `#3a4456` | inherited from `body` | Paragraphs |
| Muted text (`--muted`) | `#5b6576` | `text-muted` | Supporting lines, footer text |
| Line (`--rule`) | `#e5e7eb` | `border-rule` | Dividers and borders |

Notes:

- `brass` and `sea` are legacy names. Their values were updated to the Avyanco red and navy.
  The names were kept so existing classes keep working.
- Headings use `--heading`, which defaults to navy. Dark sections set
  `[--heading:#ffffff]` so their headings stay white.
- Error text in the form is `#ff9b9b` (light red, readable on navy).

## Typography

One typeface: **Inter** (Google Fonts via `next/font`), weights 400 to 800. This matches
avyanco.com, where the serif, sans and label styles all resolve to Inter.
Fallback stack: `system-ui, sans-serif`.

Base: 16px, line height 1.6. Headings: line height 1.15, letter spacing -0.015em
(0 for `h3`), balanced wrapping.

| Element | Mobile | Desktop (`md`+) | Weight | Colour |
|---|---|---|---|---|
| Hero H1 | 30px (`text-3xl`) | 48px (`md:text-5xl`) | 800 | White |
| Section H2 | 24px (`text-2xl`) | 36px (`md:text-4xl`) | 700 | Navy (white on dark sections) |
| Card and row H3 | 18px (`text-lg`) | 20px (`md:text-xl`) | 600 | Navy |
| Hero intro paragraph | 16px | 20px | 400 | Body |
| Hero secondary paragraph | 16px | 16px | 400 | Muted |
| "Why choose" lead paragraph | 18px | 20px | 400 | Body |
| Body text | 16px | 16px | 400 | Body |
| Support item titles, FAQ questions | 18px | 18px | 600 | Navy |
| Nav button | 14px | 15px | 600 | White |
| Buttons and CTAs | 16px | 16px | 600 | White |
| Form inputs | 16px | 16px | 400 | White |
| Footer text | 14px | 14px | 400 | Muted |
| Hero disclaimer | 14px | 14px | 400 | Muted |

Inputs stay at 16px so iOS Safari does not zoom in on focus. Line length is capped with
`max-w-prose` or `max-w-xl` on paragraphs.

## Layout

- Content width: `max-w-6xl` (1152px), centred, `px-6` side padding.
- Section spacing: `py-24` on mobile, `md:py-32` on desktop.
- Hero: full-width navy section that continues the header. Two columns from `lg`
  (`1.2fr / 0.8fr`), single column below.
- Section backgrounds: navy (header and hero), page grey (intro), white (options), navy mid, white, white, navy.
- Breakpoints are Tailwind defaults: `sm` 640px, `md` 768px, `lg` 1024px.

## Components and card designs

### Buttons

| Variant | Classes | Where |
|---|---|---|
| Primary CTA | `bg-brass px-8 py-4 font-semibold text-white hover:bg-accent-deep` | Hero, form submit |
| Nav button | `bg-brass px-4 py-2.5 md:px-6 text-sm md:text-[15px]` | Header, "Book a consultation" |
| Compact CTA | Primary CTA with `!px-6 !py-3 text-sm` | FAQ prompt box |

All buttons are square (no border radius). The form submit button dims to 60% while
sending.

### Business option cards (Explore your UAE business options)

Styled after the cards on avyanco.com. Three cards in a row on desktop (`md:grid-cols-3`,
`gap-6`), stacked on mobile, on a white section.

- Container: `rounded-[22px] border border-[#e6e8ee] bg-[#f6f7f9] p-8 sm:p-9`, no shadow
- Header: a 40px icon badge (`rounded-xl`, white, thin border, navy line icon) beside the
  `h3` title (18px mobile, 20px desktop, weight 600)
- Body: 16px, `mt-6`. The optional extra line sits below a `#e6e8ee` divider, in muted text.
- Icons: building (mainland), location pin (free zone), globe (offshore)

### Intro section (Your business. The right structure. A clear roadmap.)

- Page-grey (`#f7f8fa`) section. Heading and a short paragraph side by side on desktop.
- Six factor tiles (`rounded-2xl border border-[#e6e8ee] bg-white p-5`, 3 columns on `lg`,
  2 on `sm`): commercial activities, target customers, operating expenses, office
  requirements, ownership structure and tax obligations, each with a 40px icon badge
- Navy callout card (`rounded-[22px] bg-gulf p-8 sm:p-10`) with the line "Our consultants help
  you make informed business decisions." and the red CTA button

### FAQ prompt box

- Sits under the FAQ heading and is sticky on `md`+ (`md:sticky md:top-8`)
- `max-w-sm border-l-4 border-brass bg-limestone p-6`
- Question line 18px, weight 600, then a body line and a compact CTA

### FAQ accordions

- Native `<details>` and `<summary>`, no JavaScript
- Divider: `border-b border-rule`, with a navy top rule on the list
- Question: 18px, weight 600. The red "+" icon rotates 45 degrees when open.

### Checklist rows (What you receive)

- On the navy mid section, text `text-paper`
- Each row: `border-b border-white/20 py-4`, first row also has a top border
- Marker: a 20px sky-blue dash, not numbers, because the items are not a sequence

### Why choose Avyanco and integrated support

- Page-grey section, two columns on `lg` (`0.9fr / 1.1fr`), stacked on mobile
- Left: navy card (`rounded-[22px] bg-gulf p-8 sm:p-10 lg:p-12`) with a short red bar, the
  white heading and the two paragraphs
- Right: "Integrated business support" `h3` over a 2-column grid of white cards
  (`rounded-[22px] border border-[#e6e8ee] bg-white p-7`), each with an icon badge, an 18px
  semibold title and a body line. Icons: calculator, percent, shield-check, clipboard-check.

### Hero image

- Right column of the hero (stacks under the text on mobile)
- `public/consultation.jpg`, loaded with `next/image` (`priority`, cropped with `object-cover`)
- Aspect ratio 4:3 on mobile, 5:4 on `sm`, 4:5 portrait on `lg`+. Max width 448px.
- `border border-white/15` with a 4px red top edge. Square corners.

### Form fields

- Underline style: `border-b border-white/30 bg-transparent py-3 text-base text-white`
- Placeholder: `white/60`. Focus line: sky blue.
- Labels are visually hidden (`sr-only`) and the placeholder shows the field name.
- Fields: full name, email, phone, business activity, preferred business structure (select).

### Header

Full-width navy bar. White logo at 36px (mobile) or 44px (`sm`+) tall. Nav button on the right.

## Illustrations

All are inline SVG in `app/page.tsx` (no image downloads), coloured with the palette above.

| Component | Where | Description |
|---|---|---|
| `RoadmapIllustration` | Under the "What you receive" heading | Assessment document with checkmarks and a roadmap with three milestones |

## Motion and accessibility

- There are no automatic animations. Smooth scrolling is turned off under
  `prefers-reduced-motion`.
- Visible focus ring: 2px red outline with 3px offset on all interactive elements.
- Illustrations have `role="img"` and an `aria-label`.
- Form errors use `role="alert"`. The success message uses `role="status"`.

## Lead capture API

`POST /api/leads` with `Content-Type: application/json`.

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "phone": "+971501234567",
  "activity": "Consulting",
  "structure": "Free zone",
  "utm_source": "google",
  "utm_campaign": "dubai-business-setup"
}
```

- Required: `name`, `email`, `phone`, `activity`, `structure`. `structure` must be
  `Mainland`, `Free zone`, `Offshore / international` or `Not sure yet`.
- Optional tracking: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`,
  `gclid`, `fbclid`, `landing_page`, `referrer`. Unknown keys are ignored.
- Responses: `201` created, `400` invalid JSON, `422` validation errors, `502` Zoho failure.
- The form captures UTM parameters once per browser session and sends them automatically.
- Each lead is also appended to `data/leads.jsonl` for local development (gitignored).
  The write is skipped on hosts with a read-only filesystem.

## Zoho CRM

Set the variables in `.env.local` (copy `.env.example`) and in Vercel for production:

```
ZOHO_ACCOUNTS_URL=https://accounts.zoho.com
ZOHO_API_URL=https://www.zohoapis.com
ZOHO_CLIENT_ID=
ZOHO_CLIENT_SECRET=
ZOHO_REFRESH_TOKEN=
```

Field mapping (`app/lib/zoho.ts`):

| Form field | Zoho Lead field |
|---|---|
| Full name | `First_Name` and `Last_Name` (first word and the rest) |
| Email | `Email` |
| Phone number | `Phone` |
| Business activity | `Business_Activity` (custom, create it in Zoho) |
| Preferred business structure | `Description` (as "Preferred business structure: ...") |
| UTM and click IDs, landing page, referrer | Custom fields: `UTM_Source`, `UTM_Medium`, `UTM_Campaign`, `UTM_Term`, `UTM_Content`, `GCLID`, `FBCLID`, `Landing_Page`, `Referrer` |
| (fixed) | `Lead_Source` = `Website` |

If a custom field does not exist in Zoho, the whole request is rejected. Rename fields in
`ZOHO_FIELDS` to match your CRM. Use `ZOHO_API_URL=https://crmsandbox.zoho.com` when testing
against a sandbox, and never commit `.env.local`.
