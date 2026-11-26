"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const SALESIQ_CODE = process.env.NEXT_PUBLIC_SALESIQ_WIDGET_CODE ?? "";
// Widget script URL from your SalesIQ embed snippet (the part before "?wc=").
const SALESIQ_URL = process.env.NEXT_PUBLIC_SALESIQ_URL ?? "https://salesiq.zohopublic.com/widget";

type SalesIQ = {
  floatbutton: { visible: (v: "show" | "hide") => void };
  floatwindow: { visible: (v: "show" | "hide") => void };
  visitor: { info: (i: Record<string, string>) => void };
};
declare global {
  interface Window {
    $zoho?: { salesiq?: Partial<SalesIQ> & { widgetcode?: string; values?: object; ready?: () => void } };
  }
}

function openLiveChat(topic: string) {
  const si = window.$zoho?.salesiq;
  if (!si?.floatwindow) return false;
  if (topic) si.visitor?.info({ "Interested in": topic });
  si.floatwindow.visible("show");
  return true;
}

const input =
  "w-full rounded-xl border border-[#e6e8ee] bg-[#f6f7f9] px-3 py-2 text-xs sm:px-4 sm:py-3 sm:text-base text-gulf placeholder:text-muted focus:border-gulf focus:outline-none";

const TOPICS = [
  "Mainland company setup",
  "Free zone company setup",
  "Offshore / international structure",
  "Visas & licensing",
  "Something else",
];

function ChatForm({ topic }: { topic: string }) {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    let attribution: Record<string, string> = {};
    try {
      attribution = JSON.parse(sessionStorage.getItem("avyanco_attribution") || "{}");
    } catch {}
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(e.currentTarget)), topic, ...attribution }),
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
      <p role="status" className="rounded-2xl rounded-tl-sm bg-white px-3 py-2 text-xs sm:px-4 sm:py-3 sm:text-sm text-gulf shadow-sm">
        Thanks! We received your message and an Avyanco consultant will reply shortly.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-2 rounded-2xl bg-white p-3 shadow-sm sm:gap-3 sm:p-4">
      <input className={input} name="name" placeholder="Your name" autoComplete="name" aria-label="Your name" required />
      <input className={input} type="email" name="email" placeholder="Email" autoComplete="email" aria-label="Email" required />
      <input className={input} type="tel" name="phone" placeholder="Phone number" autoComplete="tel" aria-label="Phone number" required />
      <textarea
        className={`${input} resize-none`}
        name="message"
        rows={3}
        maxLength={2000}
        placeholder="Type your message..."
        aria-label="Message"
        required
      />
      <button
        type="submit"
        disabled={busy}
        className="bg-brass px-5 py-2 text-xs font-semibold sm:px-6 sm:py-3 sm:text-base text-white transition-colors hover:bg-accent-deep disabled:opacity-60"
      >
        {busy ? "Sending..." : "Send message"}
      </button>
      {error && (
        <p role="alert" className="text-xs text-brass sm:text-sm">
          {error}
        </p>
      )}
    </form>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState("");
  const [liveOpen, setLiveOpen] = useState(false);

  // While the SalesIQ window is open, hide our button: SalesIQ draws its own close button in the same corner.
  useEffect(() => {
    if (!SALESIQ_CODE) return;
    const id = setInterval(() => {
      const wrap = document.getElementById("zsiq_chat_wrap");
      setLiveOpen(Boolean(wrap?.classList.contains("chat-iframe-open")));
    }, 400);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="fixed bottom-5 left-5 z-50 flex flex-col items-start gap-3">
      {SALESIQ_CODE && (
        <Script id="zoho-salesiq" strategy="lazyOnload">
          {`window.$zoho=window.$zoho||{};$zoho.salesiq=$zoho.salesiq||{values:{},ready:function(){$zoho.salesiq.floatbutton.visible("hide");}};var d=document,s=d.createElement("script");s.id="zsiqscript";s.defer=true;s.src=${JSON.stringify(`${SALESIQ_URL}?wc=${SALESIQ_CODE}`)};d.body.appendChild(s);`}
        </Script>
      )}
      {open && (
        <section
          id="avyanco-chat"
          role="dialog"
          aria-label="Chat with Avyanco"
          className="flex max-h-[calc(100dvh-7rem)] w-[calc(100vw-6.25rem)] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/10 sm:w-[380px]"
        >
          <header className="flex items-center justify-between bg-gulf px-4 py-3 text-white sm:px-5 sm:py-4">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
              </span>
              <div>
                <p className="text-sm font-semibold leading-tight sm:text-base">Avyanco Advisory</p>
                <p className="text-[11px] text-white/70 sm:text-xs">Typically replies within minutes</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="text-2xl leading-none text-white/80 hover:text-white"
            >
              ×
            </button>
          </header>
          <div className="overflow-y-auto bg-[#f6f7f9] px-3 py-3 sm:px-4 sm:py-5">
            <div className="mb-2 sm:mb-4 max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-3 py-2 text-xs sm:px-4 sm:py-3 sm:text-sm text-gulf shadow-sm">
              Hello 👋 Thinking of setting up a business in the UAE? What can we help you with?
            </div>
            {!topic ? (
              <div className="grid gap-1.5 sm:gap-2" role="group" aria-label="Choose a topic">
                {TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(t)}
                    className="rounded-full border border-gulf/30 bg-white px-3 py-1.5 text-left text-xs font-medium sm:px-4 sm:py-2 sm:text-sm text-gulf transition-colors hover:bg-gulf hover:text-white"
                  >
                    {t}
                  </button>
                ))}
              </div>
            ) : (
              <>
                <div className="mb-2 sm:mb-4 ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-sm bg-gulf px-3 py-2 text-xs sm:px-4 sm:py-3 sm:text-sm text-white">
                  {topic}
                </div>
                <div className="mb-2 sm:mb-4 max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-3 py-2 text-xs sm:px-4 sm:py-3 sm:text-sm text-gulf shadow-sm">
                  Great choice. Tell us a little more and where to reach you.
                </div>
                {SALESIQ_CODE && (
                  <button
                    type="button"
                    onClick={() => {
                      if (openLiveChat(topic)) setOpen(false);
                    }}
                    className="mb-3 w-full rounded-full bg-gulf px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-gulf/90 sm:text-sm"
                  >
                    Chat live with an advisor now
                  </button>
                )}
                <ChatForm topic={topic} />
              </>
            )}
          </div>
        </section>
      )}
      {!liveOpen && (
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="avyanco-chat"
        aria-label={open ? "Close chat" : "Chat with us"}
        className="flex h-14 items-center gap-2 rounded-full bg-brass px-5 font-semibold text-white shadow-lg transition-colors hover:bg-accent-deep"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" strokeLinejoin="round" />
        </svg>
        <span className="hidden sm:inline">{open ? "Close" : "Chat with us"}</span>
      </button>
      )}
    </div>
  );
}
