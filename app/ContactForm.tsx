"use client";

import { useEffect, useState } from "react";

const TRACKING_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
] as const;
const STORAGE_KEY = "avyanco_attribution";

/** Returns true for localhost / 127.x / [::1] URLs that should not be sent to the CRM. */
function isLocalhostUrl(url: string): boolean {
  try {
    const { hostname } = new URL(url);
    return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]" || hostname.endsWith(".localhost");
  } catch {
    return false;
  }
}

// First-touch attribution: capture once per session so it survives reloads and
// in-page navigation, and is not overwritten by a later visit without UTMs.
function captureAttribution(): Record<string, string> {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
    const params = new URLSearchParams(window.location.search);
    const data: Record<string, string> = {};
    for (const k of TRACKING_KEYS) {
      const v = params.get(k);
      if (v) data[k] = v.slice(0, 200);
    }
    const landingPage = window.location.origin + window.location.pathname;
    if (!isLocalhostUrl(landingPage)) data.landing_page = landingPage;
    if (document.referrer && !isLocalhostUrl(document.referrer)) data.referrer = document.referrer.slice(0, 500);
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data;
  } catch {
    return {};
  }
}

const fieldStyles = {
  dark: "w-full border-b border-white/30 bg-transparent py-3 text-base text-white placeholder:text-white/60 focus:border-sky focus:outline-none",
  card: "w-full rounded-xl border border-[#e6e8ee] bg-[#f6f7f9] px-4 py-3 text-base text-gulf placeholder:text-muted focus:border-gulf focus:outline-none",
};

type Variant = keyof typeof fieldStyles;

export default function ContactForm({ variant = "dark" }: { variant?: Variant }) {
  const field = fieldStyles[variant];
  const isCard = variant === "card";
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    captureAttribution();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const data = { ...Object.fromEntries(new FormData(e.currentTarget)), ...captureAttribution() };
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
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

  if (sent) {
    return (
      <p role="status" className={`text-2xl font-semibold ${isCard ? "text-gulf" : "text-white"}`}>
        Thank you. An Avyanco consultant will contact you to arrange your consultation.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className={`grid ${isCard ? "gap-4" : "gap-6"}`}>
      <label className="block">
        <span className="sr-only">Full name</span>
        <input className={field} name="name" placeholder="Full name" autoComplete="name" required />
      </label>
      <label className="block">
        <span className="sr-only">Email</span>
        <input className={field} type="email" name="email" placeholder="Email" autoComplete="email" required />
      </label>
      <label className="block">
        <span className="sr-only">Phone number</span>
        <input className={field} type="tel" name="phone" placeholder="Phone number" autoComplete="tel" required />
      </label>
      <label className="block">
        <span className="sr-only">Business activity</span>
        <input className={field} name="activity" placeholder="Business activity" required />
      </label>
      <label className="block">
        <span className="sr-only">Preferred business structure</span>
        <select className={`${field} [&>option]:text-gulf`} name="structure" defaultValue="" required>
          <option value="" disabled>
            Preferred business structure
          </option>
          <option>Mainland</option>
          <option>Free zone</option>
          <option>Offshore / international</option>
          <option>Not sure yet</option>
        </select>
      </label>
      <button
        type="submit"
        disabled={busy}
        className={`mt-2 bg-brass px-8 py-4 font-semibold text-white transition-colors hover:bg-accent-deep disabled:opacity-60 ${isCard ? "w-full" : "justify-self-start"}`}
      >
        {busy ? "Sending..." : "Request consultation"}
      </button>
      {error && (
        <p role="alert" className={isCard ? "text-brass" : "text-[#ff9b9b]"}>
          {error}
        </p>
      )}
    </form>
  );
}
