import Image from "next/image";
import ContactForm from "./ContactForm";

const options = [
  {
    title: "Mainland business advisory",
    body: "Suitable for entrepreneurs exploring the UAE domestic market, commercial operations, professional services and local business expansion.",
    extra:
      "Our advisory covers business activities, ownership options, operating requirements and expected investment.",
  },
  {
    title: "Free zone business advisory",
    body: "Compare UAE free zones based on your commercial objectives, operating expenses, infrastructure requirements, international business opportunities and applicable tax rules.",
  },
  {
    title: "Offshore and international business advisory",
    body: "Explore international corporate structures, holding companies, cross-border investments and commercial structuring opportunities, subject to applicable regulations.",
  },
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
  ["Accounting and bookkeeping", "Maintain accurate financial records and understand your company's financial performance."],
  ["Corporate tax and VAT advisory", "Understand applicable tax obligations, reporting requirements and business tax considerations."],
  ["Audit and assurance", "Professional audit and assurance services through the appropriate Avyanco entity."],
  ["Corporate compliance advisory", "Understand ongoing corporate obligations, compliance risks and business continuity requirements."],
];

const faqs = [
  ["Which business structure is right for me?", "The appropriate structure depends on your business activities, customers, ownership requirements, office needs and future commercial objectives."],
  ["How much does it cost to establish a business in Dubai?", "Costs vary according to the jurisdiction, activities, premises and other commercial requirements. Our consultants can prepare a personalised cost assessment."],
  ["Can an international investor explore business opportunities in Dubai?", "Yes. International investors can evaluate various business structures, subject to applicable ownership, regulatory and activity-specific requirements."],
  ["Is Avyanco a government authority?", "No. Avyanco Business Consultancy LLC is a private business consultancy. Our advertised advisory service does not issue or facilitate the direct acquisition of restricted official government documents."],
];

const cta =
  "inline-block bg-brass px-8 py-4 font-semibold text-white transition-colors hover:bg-[#a31919]";

function Skyline() {
  // Stylised Dubai skyline, drawn as a single stroked line.
  const d =
    "M0 200 H70 V150 H110 V200 H150 V120 H185 V200 H230 V90 H262 V200 H300 V140 H340 V200 H400 V110 L412 40 L418 0 L424 40 L436 110 V200 H500 V130 H545 V200 H590 V160 H640 V200 H700 V100 H740 V200 H800 V145 H850 V200 H920 V175 H1000 V200 H1200";
  return (
    <svg
      viewBox="0 0 1200 200"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className="skyline absolute inset-x-0 bottom-0 h-40 w-full text-sea sm:h-56"
    >
      <path
        d={d}
        pathLength={1}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function HeroVisual() {
  const towers = [
    { x: 30, w: 90, h: 120, label: "Mainland", fill: "#0a2540" },
    { x: 155, w: 90, h: 190, label: "Free zone", fill: "#2c3e7e" },
    { x: 280, w: 90, h: 150, label: "Offshore", fill: "#0a2540" },
  ];
  const base = 250;
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label="Three business structures, mainland, free zone and offshore, leading to one roadmap"
      className="hidden w-full max-w-md justify-self-end lg:block"
    >
      {/* roadmap arc from the structures to a single destination */}
      <path
        d="M75 120 C 110 40, 300 30, 365 56"
        fill="none"
        stroke="#c11f1f"
        strokeWidth="2"
        strokeDasharray="6 7"
        strokeLinecap="round"
      />
      <line x1="365" y1="56" x2="365" y2="20" stroke="#0a2540" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M365 20 l28 9 l-28 9 z" fill="#c11f1f" />

      {towers.map((t) => {
        const top = base - t.h;
        const rows = Math.floor((t.h - 24) / 26);
        return (
          <g key={t.label}>
            <rect x={t.x} y={top} width={t.w} height={t.h} fill={t.fill} />
            {Array.from({ length: rows }).map((_, r) =>
              [0, 1, 2].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={t.x + 14 + c * 26}
                  y={top + 16 + r * 26}
                  width="14"
                  height="12"
                  fill="#e3c47f"
                  fillOpacity={(r + c) % 3 === 0 ? 0.95 : 0.3}
                />
              )),
            )}
            <text
              x={t.x + t.w / 2}
              y={base + 28}
              textAnchor="middle"
              fontSize="15"
              fontWeight="600"
              fill="#0a2540"
            >
              {t.label}
            </text>
          </g>
        );
      })}
      <line x1="10" y1={base} x2="390" y2={base} stroke="#0a2540" strokeWidth="2" />
    </svg>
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
      <rect x="40" y="44" width="70" height="8" rx="2" fill="#e3c47f" />
      <g stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round">
        <line x1="40" y1="82" x2="150" y2="82" />
        <line x1="40" y1="106" x2="130" y2="106" />
        <line x1="40" y1="130" x2="150" y2="130" />
        <line x1="40" y1="154" x2="120" y2="154" />
        <line x1="40" y1="178" x2="140" y2="178" />
      </g>
      <g fill="none" stroke="#e3c47f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
        <circle cx="215" cy="250" r="9" fill="#2c3e7e" />
        <circle cx="320" cy="190" r="9" fill="#2c3e7e" />
        <circle cx="430" cy="110" r="9" fill="#2c3e7e" />
      </g>
      {/* destination flag */}
      <line x1="450" y1="40" x2="450" y2="12" stroke="#e3c47f" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M450 12 l26 9 l-26 9 z" fill="#c11f1f" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <header className="bg-gulf text-white">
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
          <a href="#consultation" className="bg-brass px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#a31919] md:px-6 md:text-[15px]">
            Book a consultation
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-56 pt-16 sm:pb-72 sm:pt-28 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
            <h1 className="max-w-4xl text-3xl md:text-5xl">
              Start smart. Grow confidently. Build your business in Dubai.
            </h1>
            <p className="mt-8 max-w-xl text-base md:text-xl">
              Expert business advisory for entrepreneurs, international investors and established
              companies looking to enter or expand within the UAE market.
            </p>
            <p className="mt-4 max-w-xl text-sea">
              At Avyanco, we help you understand your business options, evaluate investment costs
              and develop the right corporate structure for your long-term objectives.
            </p>
            <a href="#consultation" className={`${cta} mt-10`}>
              Get your personalised business assessment
            </a>
            <p className="mt-6 max-w-md text-sm text-sea">
              Avyanco Business Consultancy LLC is an independent private consultancy and is not a
              government authority.
            </p>
            </div>
            <HeroVisual />
          </div>
          <Skyline />
        </section>

        {/* Intro */}
        <section className="bg-paper">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-[1.1fr_1fr] md:py-32">
            <h2 className="text-2xl md:text-4xl">
              Your business. The right structure. A clear roadmap.
            </h2>
            <div className="max-w-prose space-y-5 md:pt-3">
              <p>
                Every business is different. Choosing a suitable jurisdiction requires careful
                consideration of your commercial activities, target customers, operating expenses,
                office requirements, ownership structure and tax obligations.
              </p>
              <p className="font-semibold">Our consultants help you make informed business decisions.</p>
            </div>
          </div>
        </section>

        {/* Options */}
        <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <h2 className="max-w-2xl text-2xl md:text-4xl">Explore your UAE business options</h2>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {options.map((o) => (
              <article
                key={o.title}
                className="flex flex-col border-t-4 border-brass bg-paper p-8 shadow-[0_1px_2px_rgba(10,37,64,0.08)]"
              >
                <h3 className="text-lg md:text-xl">{o.title}</h3>
                <p className="mt-4">{o.body}</p>
                {o.extra && <p className="mt-4 text-sea">{o.extra}</p>}
              </article>
            ))}
          </div>
        </section>

        {/* What you receive */}
        <section className="bg-sea text-paper">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_1.1fr] md:py-32">
            <div>
              <h2 className="text-2xl md:text-4xl">What you receive from your business consultation</h2>
              <RoadmapIllustration />
            </div>
            <ul className="self-start">
              {receive.map((r) => (
                <li key={r} className="flex gap-4 border-b border-white/20 py-4 first:border-t">
                  <span aria-hidden="true" className="mt-[0.7em] h-px w-5 shrink-0 bg-[#e3c47f]" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Why Avyanco */}
        <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="grid gap-10 md:grid-cols-2">
            <h2 className="text-2xl md:text-4xl">Why choose Avyanco?</h2>
            <div className="max-w-prose space-y-5 md:pt-3">
              <p className="text-lg md:text-xl">
                Avyanco combines corporate consultancy with accounting, auditing, taxation and
                business compliance expertise.
              </p>
              <p>
                Our approach considers not only your initial investment but also the long-term
                financial and operational requirements of your business.
              </p>
            </div>
          </div>

          <h3 className="mt-24 text-lg md:text-xl">Integrated business support</h3>
          <div className="mt-8 grid border-t border-gulf sm:grid-cols-2">
            {support.map(([t, b], i) => (
              <div
                key={t}
                className={`border-b border-rule py-8 ${i % 2 === 0 ? "sm:pr-10" : "sm:border-l sm:pl-10"}`}
              >
                <h4 className="text-lg font-semibold">{t}</h4>
                <p className="mt-2 max-w-sm">{b}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-paper">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_1.4fr] md:py-32">
            <h2 className="text-2xl md:text-4xl">Frequently asked questions</h2>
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

        {/* Consultation */}
        <section id="consultation" className="bg-gulf text-white">
          <div className="mx-auto grid max-w-6xl gap-14 px-6 py-24 md:grid-cols-2 md:py-32">
            <div>
              <h2 className="text-2xl md:text-4xl">Speak with a UAE business expert</h2>
              <p className="mt-6 max-w-sm text-lg text-white/80">
                Get professional guidance before making your business investment.
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-6 py-14 text-sm">
        <h2 className="text-base font-semibold">Important disclosure</h2>
        <div className="mt-3 max-w-3xl space-y-3 text-sea">
          <p>
            Avyanco Business Consultancy LLC is a private consultancy, independent of government
            authorities. Fees for consultancy services are separate from any applicable official
            government charges. Government services may be accessed directly through the relevant
            official government portals.
          </p>
          <p>All government decisions and approvals remain at the discretion of the competent authorities.</p>
          <p>
            Official UAE government information:{" "}
            <a className="underline" href="https://u.ae/" target="_blank" rel="noopener noreferrer">
              u.ae
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
