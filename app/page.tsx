import Image from "next/image";
import abel from "./assets/employees/abel (1).avif";
import astha from "./assets/employees/astha.avif";
import dhiren from "./assets/employees/dhiren.avif";
import ishan from "./assets/employees/ishan (1).avif";
import tanya from "./assets/employees/tanya.avif";
import vikas from "./assets/employees/vikas (3).avif";
import HeroForm from "./HeroForm";

const options = [
  {
    icon: "mainland",
    imageAlt: "Dubai commercial district towers along Sheikh Zayed Road at dusk",
    title: "Mainland business advisory",
    body: "Suitable for entrepreneurs exploring the UAE domestic market, commercial operations, professional services and local business expansion.",
    extra:
      "Our advisory covers business activities, ownership options, operating requirements and expected investment.",
  },
  {
    icon: "freezone",
    imageAlt: "Burj Khalifa rising above palm trees in Dubai",
    title: "Free zone business advisory",
    body: "Compare UAE free zones based on your commercial objectives, operating expenses, infrastructure requirements, international business opportunities and applicable tax rules.",
  },
  {
    icon: "offshore",
    imageAlt: "Container port with cranes representing international trade",
    title: "Offshore and international business advisory",
    body: "Explore international corporate structures, holding companies, cross-border investments and commercial structuring opportunities, subject to applicable regulations.",
  },
];

const factors = [
  ["activities", "Commercial activities"],
  ["customers", "Target customers"],
  ["expenses", "Operating expenses"],
  ["office", "Office requirements"],
  ["ownership", "Ownership structure"],
  ["tax", "Tax obligations"],
];

const receive = [
  "Personalised business needs assessment",
  "Suitable jurisdiction comparison",
  "Estimated business establishment costs",
  "Annual operating cost projections",
  "Corporate ownership recommendations",
  "Accounting and tax considerations",
  "Ongoing compliance assessment",
  "A tailored business roadmap",
];

const support = [
  ["accounting", "Accounting and bookkeeping", "Maintain accurate financial records and understand your company's financial performance."],
  ["tax", "Corporate tax and VAT advisory", "Understand applicable tax obligations, reporting requirements and business tax considerations."],
  ["audit", "Audit and assurance", "Professional audit and assurance services through the appropriate Avyanco entity."],
  ["compliance", "Corporate compliance advisory", "Understand ongoing corporate obligations, compliance risks and business continuity requirements."],
];

const faqs = [
  ["Which business structure is right for me?", "The appropriate structure depends on your business activities, customers, ownership requirements, office needs and future commercial objectives."],
  ["How much does it cost to establish a business in Dubai?", "Costs vary according to the jurisdiction, activities, premises and other commercial requirements. Our consultants can prepare a personalised cost assessment."],
  ["Can an international investor explore business opportunities in Dubai?", "Yes. International investors can evaluate various business structures, subject to applicable ownership, regulatory and activity-specific requirements."],
  ["Is Avyanco a government authority?", "No. Avyanco Business Consultancy LLC is a private business consultancy. Our advertised advisory service does not issue or facilitate the direct acquisition of restricted official government documents."],
];

// Set in .env.local — digits only, with country code (no "+" or spaces)
const CONTACT_NUMBER = process.env.NEXT_PUBLIC_CONTACT_NUMBER ?? "";
// Team photos live in app/assets/employees. Names and titles are from https://avyanco.com/about-us/.
const employees = [
  { name: "Vikas Dhingra", role: "Chief Financial Officer", focus: "Tax & Structuring", photo: vikas },
  { name: "Ishan Naruka", role: "Head of Growth", focus: "Free Zones & Expansion", photo: ishan },
  { name: "Astha Joshi", role: "Team Manager", focus: "Business Development", photo: astha },
  { name: "Dhirendra Khadka", role: "Business Development Manager", focus: "Tax & Company Formation", photo: dhiren },
  { name: "Tanya Ashiq", role: "Business Setup Consultant", focus: "UAE Company Formation", photo: tanya },
  { name: "Abel Thomas", role: "Audit Associate", focus: "Audit & Assurance", photo: abel },
];

const socials: [string, string, string, string][] = [
  ["Facebook", "https://www.facebook.com/Avyanco", "M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.7V13h2.7v8h3.1Z", "bg-[#1877F2]"],
  ["LinkedIn", "https://www.linkedin.com/company/avyanco", "M6.9 8.9H3.7V20h3.2V8.9ZM5.3 4a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.3 13.6c0-3-1.6-4.9-4.2-4.9-1.4 0-2.3.7-2.7 1.4V8.9h-3.1V20h3.2v-6c0-1.6.6-2.6 1.9-2.6s1.7 1 1.7 2.6V20h3.2v-6.4Z", "bg-[#0A66C2]"],
  ["Instagram", "https://www.instagram.com/avyanco", "M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2Zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm5.9-7.8a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21 8.4c-.1-1.6-.4-3-1.6-4.2-1.2-1.2-2.6-1.5-4.2-1.6-1.7-.1-6.7-.1-8.4 0-1.6.1-3 .4-4.2 1.6C1.4 5.4 1.1 6.8 1 8.4c-.1 1.7-.1 6.7 0 8.4.1 1.6.4 3 1.6 4.2 1.2 1.2 2.6 1.5 4.2 1.6 1.7.1 6.7.1 8.4 0 1.6-.1 3-.4 4.2-1.6 1.2-1.2 1.5-2.6 1.6-4.2.1-1.7.1-6.7 0-8.4ZM19 18.5a3.4 3.4 0 0 1-1.9 1.9c-1.3.5-4.4.4-5.1.4s-3.8.1-5.1-.4a3.4 3.4 0 0 1-1.9-1.9c-.5-1.3-.4-4.4-.4-5.1s-.1-3.8.4-5.1a3.4 3.4 0 0 1 1.9-1.9c1.3-.5 4.4-.4 5.1-.4s3.8-.1 5.1.4A3.4 3.4 0 0 1 19 8.4c.5 1.3.4 4.4.4 5.1s.1 3.8-.4 5Z", "bg-gradient-to-tr from-[#f9a03f] via-[#e1306c] to-[#833ab4]"],
  ["X", "https://x.com/avyanco", "M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.2-8.3L1.9 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.3 4.7H5.5l11.2 14.5Z", "bg-black"],
  ["YouTube", "https://www.youtube.com/@avyanco", "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z", "bg-[#ff0000]"],
  ["TikTok", "https://www.tiktok.com/@avyanco", "M16.6 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9a6.9 6.9 0 0 0 4 1.3V7.2a4 4 0 0 1-4-4.2Z", "bg-black"],
];

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";

const cta =
  "inline-block bg-brass px-8 py-4 font-semibold text-white transition-colors hover:bg-accent-deep";

function OptionIcon({ name, tone = "bg-white" }: { name: string; tone?: string }) {
  const paths: Record<string, React.ReactNode> = {
    // office building
    mainland: (
      <>
        <path d="M5 21V4h9v17" />
        <path d="M14 9h5v12" />
        <path d="M8 8h3M8 12h3M8 16h3" />
        <path d="M3 21h18" />
      </>
    ),
    // free zone: location pin
    freezone: (
      <>
        <path d="M12 21s-6-5.4-6-10a6 6 0 1112 0c0 4.6-6 10-6 10z" />
        <circle cx="12" cy="11" r="2.2" />
      </>
    ),
    activities: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2" />
        <path d="M3 13h18" />
      </>
    ),
    customers: (
      <>
        <circle cx="9" cy="8" r="3.2" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <path d="M16 5.2a3 3 0 010 5.6M18.5 14.6c1.6.8 2.5 2.6 2.5 5.4" />
      </>
    ),
    expenses: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M14.6 9.3C14.1 8.5 13.2 8 12 8c-1.4 0-2.5.7-2.5 1.8 0 2.6 5 1.2 5 3.8 0 1.1-1.1 1.9-2.5 1.9-1.2 0-2.2-.5-2.7-1.4M12 6v2M12 16v2" />
      </>
    ),
    office: (
      <>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </>
    ),
    ownership: (
      <>
        <path d="M12 3a9 9 0 109 9h-9z" />
        <path d="M15 3.5A9 9 0 0120.5 9H15z" />
      </>
    ),
    tax: (
      <>
        <path d="M19 5L5 19" />
        <circle cx="7" cy="7" r="2.2" />
        <circle cx="17" cy="17" r="2.2" />
      </>
    ),
    accounting: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M8 7h8M8 12h2M12 12h2M16 12h.01M8 16h2M12 16h2M16 16h.01" />
      </>
    ),
    audit: (
      <>
        <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" />
        <path d="M8.5 12l2.5 2.5 4.5-5" />
      </>
    ),
    compliance: (
      <>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 4V3h6v1M9 13l2 2 4-4" />
      </>
    ),
    // offshore and international: globe
    offshore: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3c2.6 2.4 4 5.6 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.6-4-9s1.4-6.6 4-9z" />
      </>
    ),
  };
  return (
    <span
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e6e8ee] text-gulf ${tone}`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {paths[name]}
      </svg>
    </span>
  );
}

function RoadmapIllustration() {
  return (
    <svg
      viewBox="0 0 480 300"
      role="img"
      aria-label="Illustration of a business assessment document and a roadmap with milestones"
      className="mt-10 w-full max-w-md"
    >
      {/* assessment document */}
      <rect x="20" y="20" width="170" height="220" rx="6" fill="#ffffff" fillOpacity="0.08" stroke="#ffffff" strokeOpacity="0.5" />
      <rect x="40" y="44" width="70" height="8" rx="2" fill="#5896b8" />
      <g stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round">
        <line x1="40" y1="82" x2="150" y2="82" />
        <line x1="40" y1="106" x2="130" y2="106" />
        <line x1="40" y1="130" x2="150" y2="130" />
        <line x1="40" y1="154" x2="120" y2="154" />
        <line x1="40" y1="178" x2="140" y2="178" />
      </g>
      <g fill="none" stroke="#5896b8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M158 80l4 4 8-9" />
        <path d="M158 128l4 4 8-9" />
        <path d="M158 176l4 4 8-9" />
      </g>
      <rect x="40" y="204" width="60" height="20" rx="2" fill="#c11f1f" />

      {/* roadmap path */}
      <path
        d="M215 250 C 270 250, 260 190, 320 190 S 380 120, 430 110 S 450 60, 450 40"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.6"
        strokeWidth="2"
        strokeDasharray="6 7"
        strokeLinecap="round"
      />
      <g stroke="#ffffff" strokeWidth="2">
        <circle cx="215" cy="250" r="9" fill="#1e3a66" />
        <circle cx="320" cy="190" r="9" fill="#1e3a66" />
        <circle cx="430" cy="110" r="9" fill="#1e3a66" />
      </g>
      {/* destination flag */}
      <line x1="450" y1="40" x2="450" y2="12" stroke="#5896b8" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M450 12 l26 9 l-26 9 z" fill="#c11f1f" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <header className="border-b border-white/10 bg-gulf text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" aria-label="Avyanco home">
            <Image
              src="/logo-white.webp"
              alt="Avyanco"
              width={982}
              height={242}
              priority
              className="h-9 w-auto sm:h-11"
            />
          </a>
          <a href="#assessment" className="whitespace-nowrap bg-brass px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-deep sm:px-4 sm:py-2.5 sm:text-sm md:px-6 md:text-[15px]">
            Book a consultation
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gulf text-white [--heading:#ffffff]">
          <Image
            src="/dubai-skyline.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="pointer-events-none object-cover opacity-[0.15] mix-blend-luminosity"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pb-16 pt-12 sm:pb-24 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <h1 className="max-w-3xl text-3xl md:text-5xl">
                Start smart. Grow confidently. Build your business in Dubai.
              </h1>
              <p className="mt-6 max-w-xl text-sm text-white/90 md:text-base">
                Expert business advisory for entrepreneurs, international investors and established
                companies looking to enter or expand within the UAE market.
              </p>
              <p className="mt-3 max-w-xl text-xs text-white/70 md:text-sm">
                At Avyanco, we help you understand your business options, evaluate investment costs
                and develop the right corporate structure for your long-term objectives.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs sm:text-sm">
                <span className="text-sm font-bold sm:text-base" aria-hidden="true">
                  <span className="text-[#4285F4]">G</span>
                  <span className="text-[#EA4335]">o</span>
                  <span className="text-[#FBBC05]">o</span>
                  <span className="text-[#4285F4]">g</span>
                  <span className="text-[#34A853]">l</span>
                  <span className="text-[#EA4335]">e</span>
                </span>
                <span className="font-semibold">4.7</span>
                <span className="relative inline-block text-white/25" aria-hidden="true">
                  ★★★★★
                  <span className="absolute inset-y-0 left-0 w-[94%] overflow-hidden whitespace-nowrap text-[#FBBC05]">
                    ★★★★★
                  </span>
                </span>
                <span className="sr-only">Rated 4.7 out of 5 on Google</span>
              </div>
              <p className="mt-6 max-w-md text-xs text-white/60">
                Avyanco Business Consultancy LLC is an independent private consultancy and is not a
                government authority.
              </p>
            </div>
            <HeroForm />
          </div>
        </section>

        {/* Intro */}
        <section className="bg-limestone">
          <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <div className="grid gap-8 md:grid-cols-[1.1fr_1fr] md:gap-16">
              <h2 className="text-2xl md:text-4xl">
                Your business. The right structure. A clear roadmap.
              </h2>
              <p className="max-w-prose md:pt-3">
                Every business is different. Choosing a suitable jurisdiction requires careful
                consideration of the following.
              </p>
            </div>

            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {factors.map(([icon, label]) => (
                <li
                  key={label}
                  className="flex items-center gap-4 rounded-2xl border border-[#e6e8ee] bg-white p-5"
                >
                  <OptionIcon name={icon} tone="bg-[#f6f7f9]" />
                  <span className="font-semibold text-gulf">{label}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-6 rounded-[22px] bg-gulf p-8 sm:p-10 md:flex-row md:items-center md:justify-between">
              <p className="max-w-md text-lg font-semibold text-white md:text-xl">
                Our consultants help you make informed business decisions.
              </p>
              <a href="#assessment" className={`${cta} shrink-0 text-center`}>
                Get your personalised business assessment
              </a>
            </div>
          </div>
        </section>

        {/* Options */}
        {/* <section id="options" className="bg-paper">
          <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <h2 className="max-w-2xl text-2xl md:text-4xl">Explore your UAE business options</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {options.map((o) => (
                <article
                  key={o.title}
                  className="flex flex-col rounded-[22px] border border-[#e6e8ee] bg-[#f6f7f9] p-8 sm:p-9"
                >
                  <div className="flex items-start gap-3">
                    <OptionIcon name={o.icon} />
                    <h3 className="pt-1.5 text-lg md:text-xl">{o.title}</h3>
                  </div>
                  <p className="mt-6">{o.body}</p>
                  {o.extra && (
                    <p className="mt-5 border-t border-[#e6e8ee] pt-5 text-muted">{o.extra}</p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section> */}

        <section id="options" className="bg-paper">
          <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <div className="max-w-2xl">
              <div aria-hidden="true" className="h-1 w-12 bg-brass" />
              <h2 className="mt-5 text-2xl md:text-4xl">Explore your UAE business options</h2>
              <p className="mt-4 text-muted">
                Three ways to structure your company in the UAE. We help you compare them before you invest.
              </p>
            </div>

            <div className="mt-12 grid items-stretch gap-6 md:grid-cols-3">
              {options.map((o, i) => (
                <article
                  key={o.title}
                  className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#e6e8ee] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={`/opt-${o.icon}.jpg`}
                      alt={o.imageAlt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-gulf/95 via-gulf/40 to-transparent"
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold tracking-wide text-gulf">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="absolute inset-x-6 bottom-5 text-xl leading-snug !text-white md:text-2xl">
                      {o.title}
                    </h3>
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <p className="flex-1 text-[15px] leading-relaxed">{o.body}</p>
                    <a
                      href="#assessment"
                      className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-brass transition-colors hover:text-accent-deep"
                    >
                      Get free advice
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {options.some((o) => o.extra) && (
              <p className="mt-8 border-t border-[#e6e8ee] pt-4 text-xs text-muted md:whitespace-nowrap md:text-sm">
                {options.find((o) => o.extra)?.extra}
              </p>
            )}
          </div>
        </section>

        {/* Our team */}
        <section id="team" className="bg-limestone">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <h2 className="max-w-2xl text-2xl md:text-4xl">Meet your Avyanco consultants</h2>
            <p className="mt-4 max-w-xl">
              The people who will guide you from your first question to a working business.
            </p>
            <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-6">
              {employees.map((e) => (
                <li key={e.name}>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[18px] border border-[#e6e8ee] bg-white">
                    <Image
                      src={e.photo}
                      alt={`${e.name}, ${e.role} at Avyanco`}
                      fill
                      sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 46vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-3 text-center text-base font-semibold leading-tight text-gulf">{e.name}</p>
                  <p className="mt-1 text-center text-sm leading-snug text-gulf/80">{e.role}</p>
                  <p className="text-center text-xs leading-snug text-muted">{e.focus}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* What you receive */}
        <section className="bg-sea text-paper [--heading:#ffffff]">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_1.1fr] md:py-32">
            <div>
              <h2 className="text-2xl md:text-4xl">What you receive from your business consultation</h2>
              <RoadmapIllustration />
            </div>
            <ul className="self-start">
              {receive.map((r) => (
                <li key={r} className="flex gap-4 border-b border-white/20 py-4 first:border-t">
                  <span aria-hidden="true" className="mt-[0.7em] h-px w-5 shrink-0 bg-[#5896b8]" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Why Avyanco */}
        <section className="bg-limestone">
          <div className="mx-auto grid max-w-6xl gap-6 px-6 py-24 md:py-32 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="flex flex-col justify-center rounded-[22px] bg-gulf p-8 text-white [--heading:#ffffff] sm:p-10 lg:p-12">
              <div aria-hidden="true" className="h-1 w-12 bg-brass" />
              <h2 className="mt-6 text-2xl md:text-4xl">Why choose Avyanco?</h2>
              <p className="mt-6 text-lg text-white/90">
                Avyanco combines corporate consultancy with accounting, auditing, taxation and
                business compliance expertise.
              </p>
              <p className="mt-4 text-white/70">
                Our approach considers not only your initial investment but also the long-term
                financial and operational requirements of your business.
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brass">Beyond company setup</p>
              <h3 className="mt-2 text-xl md:text-2xl">Integrated business support</h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {support.map(([icon, t, b], i) => (
                  <div
                    key={t}
                    className="group relative flex flex-col overflow-hidden rounded-[22px] border border-[#e6e8ee] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-xl sm:p-7"
                  >
                    <div className="flex items-start justify-between">
                      <OptionIcon
                        name={icon}
                        tone="!h-12 !w-12 !rounded-2xl !border-transparent bg-brass/10 !text-brass transition-colors duration-300 group-hover:bg-brass group-hover:!text-white"
                      />
                      <span
                        aria-hidden="true"
                        className="text-3xl font-extrabold leading-none text-gulf/10 transition-colors duration-300 group-hover:text-brass/25"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h4 className="mt-6 text-lg font-semibold leading-snug text-gulf">{t}</h4>
                    <p className="mt-2 text-[15px] leading-relaxed">{b}</p>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brass transition-transform duration-300 group-hover:scale-x-100"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-paper">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_1.4fr] md:py-32">
            <div className="self-start md:sticky md:top-8">
              <h2 className="text-2xl md:text-4xl">Frequently asked questions</h2>
              <div className="mt-10 max-w-sm border-l-4 border-brass bg-limestone p-6">
                <p className="text-lg font-semibold">Have a question that is not answered here?</p>
                <p className="mt-2">
                  Speak with a UAE business expert and get guidance before making your business
                  investment.
                </p>
                <a href="#assessment" className={`${cta} mt-5 !px-6 !py-3 text-sm`}>
                  Request your personalised business consultation
                </a>
              </div>
            </div>
            <div className="border-t border-gulf">
              {faqs.map(([q, a]) => (
                <details key={q} className="border-b border-rule">
                  <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 text-lg font-semibold">
                    {q}
                    <span
                      className="plus mt-0.5 text-2xl leading-none text-brass transition-transform"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-prose pb-6">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gradient-to-b from-gulf to-[#0b1f55] text-white/90 [--heading:#ffffff]">
        <div className="mx-auto max-w-6xl px-6 pb-24 pt-16 sm:pb-12">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[22px] border border-white/15 bg-white/[0.04] p-7 shadow-xl sm:p-8">
              <Image src="/logo-white.webp" alt="Avyanco Logo" width={982} height={242} className="h-12 w-auto" />
              <h2 className="mt-5 text-2xl font-bold text-white">Contact Avyanco</h2>
              <div className="mt-4 space-y-3 text-base">
                <p>
                  <span className="font-bold text-white">Phone: </span>
                  <a className="hover:underline" href="tel:+971588288968">+971 58 828 8968</a>
                </p>
                <p>
                  <span className="font-bold text-white">Email: </span>
                  <a className="hover:underline" href="mailto:help@avyanco.com">help@avyanco.com</a>
                </p>
                <p>
                  <span className="block font-bold text-white">Address:</span>
                  Level 36, Burj Al Salam Tower, Trade Center First, Sheikh Zayed Road, Dubai, UAE.
                </p>
                <p>
                  <span className="block font-bold text-white">Office Time:</span>
                  Monday to Friday
                  <br />
                  9:00 AM To 6:00 PM - (GST)
                </p>
              </div>
              <ul className="mt-6 flex flex-wrap gap-3">
                {socials.map(([label, href, path, bg]) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Avyanco on ${label}`}
                      className={`flex h-11 w-11 items-center justify-center rounded-full text-white transition-transform hover:scale-110 ${bg}`}
                    >
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                        <path d={path} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col rounded-[22px] border border-white/15 bg-white/[0.04] p-7 shadow-xl sm:p-8">
              <h2 className="text-2xl font-bold text-white">Find Us on Map</h2>
              <p className="mt-3 text-base">
                Visit our Dubai office for a personalized business setup consultation.
              </p>
              <iframe
                title="Avyanco Business Consultancy office on Google Maps"
                src="https://www.google.com/maps?q=Avyanco+Business+Setup+Consultancy+Burj+Al+Salam+Tower+Dubai&output=embed"
                className="mt-5 min-h-[260px] w-full flex-1 rounded-2xl border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          <div className="mt-10 border-t border-white/15 pt-6 text-xs leading-relaxed text-white/65">
            <p>Copyright © 2026 Avyanco. All Rights Reserved.</p>
            <p className="mt-3">
              <span className="font-bold text-white/85">Disclaimer: </span>
              The data and services offered on this website by Avyanco Business Consultancy LLC or any
              other social media ads sponsored by Avyanco Business Consultancy LLC are independent and
              not endorsed by, affiliated with, or otherwise connected to any government agencies.
              Avyanco Business Consultancy LLC is a Corporate Service Provider (CSP) licensed by the
              Dubai Economic Department under license number #909402. Avyanco is licensed to provide
              administrative services to public and private institutions and companies, whether inside
              or outside the United Arab Emirates, willing to conduct business - such as completing
              registration procedures, obtaining the necessary licenses from official authorities, and
              establishing partnerships with foreign companies. It also provides secretarial and
              specialized services, including consulting, marketing, and administrative support.
            </p>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24s8.24 3.7 8.24 8.24-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07s.88 2.4 1 2.56c.12.17 1.74 2.65 4.2 3.72.59.25 1.05.4 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
          </svg>
        </a>
        <a
          href={`tel:+${CONTACT_NUMBER}`}
          aria-label="Call us"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-brass text-white shadow-lg transition-transform hover:scale-105"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
            <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
          </svg>
        </a>
      </div>
    </>
  );
}
