"use client";

import { useEffect, useState } from "react";
import { SERVICE_OPTIONS, TIMELINES } from "./lib/consultation-options";

const ATTRIBUTION_KEY = "avyanco_attribution";

/** Returns true for localhost / 127.x / [::1] URLs that should not be sent to the CRM. */
function isLocalhostUrl(url: string): boolean {
  try {
    const { hostname } = new URL(url);
    return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]" || hostname.endsWith(".localhost");
  } catch {
    return false;
  }
}

const field =
  "w-full rounded-lg bg-white px-4 py-2.5 text-sm text-gulf placeholder:text-[#7b8494] focus:outline-none focus:ring-2 focus:ring-sky";
const select = `${field} appearance-none pl-4 pr-10`;

function Chevron() {
  return (
    <svg
      className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gulf"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function UaeFlag() {
  return (
    <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true" className="rounded-[2px]">
      <rect width="22" height="16" fill="#fff" />
      <rect width="22" height="5.4" fill="#00732f" />
      <rect y="10.6" width="22" height="5.4" fill="#000" />
      <rect width="6" height="16" fill="#ff0000" />
    </svg>
  );
}

export default function HeroForm() {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // Make sure first-touch attribution is stored even if the visitor never opens the other forms.
  useEffect(() => {
    try {
      if (sessionStorage.getItem(ATTRIBUTION_KEY)) return;
      const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"];
      const params = new URLSearchParams(window.location.search);
      const data: Record<string, string> = {};
      for (const k of keys) {
        const v = params.get(k);
        if (v) data[k] = v.slice(0, 200);
      }
      const landingPage = window.location.origin + window.location.pathname;
      if (!isLocalhostUrl(landingPage)) data.landing_page = landingPage;
      if (document.referrer && !isLocalhostUrl(document.referrer)) data.referrer = document.referrer.slice(0, 500);
      sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(data));
    } catch {}
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const form = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    // The +971 prefix is shown in the field; a number typed with its own "+" is kept as is.
    const raw = (form.phone ?? "").trim();
    form.phone = raw.startsWith("+") ? raw : `+971 ${raw.replace(/^0+/, "")}`;
    let attribution: Record<string, string> = {};
    try {
      attribution = JSON.parse(sessionStorage.getItem(ATTRIBUTION_KEY) || "{}");
    } catch {}
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, ...attribution }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => null);
        const first = j?.errors ? Object.values(j.errors)[0] : null;
        throw new Error((first as string) || j?.error || "Something went wrong");
      }
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      id="assessment"
      className="relative w-full min-w-0 scroll-mt-6 overflow-hidden rounded-[22px] border border-white/15 bg-gradient-to-b from-[#16306a] to-[#0b1f55] text-white shadow-2xl lg:justify-self-end lg:w-full lg:max-w-[440px]"
    >
      <div className="h-[3px] bg-gradient-to-r from-brass via-[#ff3b3b] to-brass" aria-hidden="true" />
      <div className="border-b border-white/15 px-5 pb-4 pt-4 sm:px-6">
        <h2 className="!text-white text-xl font-extrabold sm:text-2xl">Get a Free Consultation</h2>
        <p className="mt-1.5 text-xs leading-relaxed text-white/85 sm:text-sm">
          Share your details and our consultant will call you shortly to discuss the best UAE setup
          option for your business.
        </p>
      </div>

      <div className="px-5 py-5 sm:px-6">
        {sent ? (
          <p role="status" className="py-6 text-xl font-semibold">
            Thank you. An Avyanco consultant will call you shortly to arrange your consultation.
          </p>
        ) : (
          <form onSubmit={onSubmit} className="grid grid-cols-[minmax(0,1fr)] gap-3">
            <input className={field} name="name" placeholder="Full Name" autoComplete="name" aria-label="Full name" required />

            <div className="flex items-center rounded-lg bg-white focus-within:ring-2 focus-within:ring-sky">
              <span className="flex items-center gap-2 pl-4 pr-2 text-sm text-gulf">
                <UaeFlag />
                <span>+971</span>
              </span>
              <input
                className="min-w-0 flex-1 rounded-r-lg bg-transparent py-2.5 pr-4 text-sm text-gulf placeholder:text-[#7b8494] focus:outline-none"
                type="tel"
                name="phone"
                placeholder="Phone Number"
                autoComplete="tel-national"
                aria-label="Phone number"
                required
              />
            </div>

            <input className={field} type="email" name="email" placeholder="Email Address" autoComplete="email" aria-label="Email address" required />

            <div className="relative">
              <select className={select} name="timeline" defaultValue="" aria-label="When are you planning to set up your business?" required>
              <option value="" disabled>
                When are you planning to set up your business?
              </option>
              {TIMELINES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
              <Chevron />
            </div>

            <div className="relative">
              <select className={select} name="service" defaultValue="Business Setup" aria-label="Business activity" required>
              {SERVICE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
              <Chevron />
            </div>

            <textarea
              className={`${field} min-h-[68px] resize-y`}
              name="message"
              rows={2}
              maxLength={2000}
              placeholder="Message / Enquiry"
              aria-label="Message or enquiry"
            />

            <button
              type="submit"
              disabled={busy}
              className="mt-1 rounded-lg bg-gradient-to-r from-brass to-[#e0262a] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_24px_rgba(193,31,31,0.45)] transition hover:brightness-110 disabled:opacity-60"
            >
              {busy ? "Sending..." : "Send Free Quote Request"}
            </button>
            {error && (
              <p role="alert" className="text-sm text-[#ff9b9b]">
                {error}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
