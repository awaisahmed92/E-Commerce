"use client";

import { useEffect, useState } from "react";
import type { PromoPopupConfig } from "@/lib/promo-popup";

const DISMISS_KEY = "kdh-promo-badge";

export default function PromoPopup({ config }: { config: PromoPopupConfig }) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!config.enabled) return;
    try {
      if (localStorage.getItem(DISMISS_KEY) === config.version) return;
    } catch {
      /* private mode */
    }
    setHidden(false);
  }, [config.enabled, config.version]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, config.version]);

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, config.version);
    } catch {
      /* ignore */
    }
    setOpen(false);
    setHidden(true);
  };

  const close = () => setOpen(false);

  const signup = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("saving");
    setMessage("");
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const json = await res.json();
    if (!json.ok) {
      setStatus("error");
      setMessage(json.error || "Could not save that email.");
      return;
    }
    if (config.coupon) {
      try {
        localStorage.setItem("bias_coupon", config.coupon);
      } catch {
        /* ignore */
      }
    }
    setStatus("done");
    setMessage(config.coupon ? `You're in. Code ${config.coupon} will be ready at checkout.` : "You're on the list.");
    window.setTimeout(dismiss, 1600);
  };

  if (!config.enabled || hidden) return null;

  return (
    <>
      {!open && (
        <div className="fixed bottom-6 left-4 z-50 sm:left-6">
          <button
            type="button"
            aria-label="Hide offer"
            onClick={dismiss}
            className="absolute -top-1 left-1/2 z-10 grid h-6 w-6 -translate-x-1/2 place-items-center rounded-full bg-white text-sm leading-none text-[#2a3140] shadow"
          >
            ×
          </button>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white text-center text-[15px] font-bold leading-tight text-[#2a3140] shadow-xl"
          >
            Get
            <br />
            {config.percent}%
            <br />
            Off
          </button>
        </div>
      )}
      {open && (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 p-4" onClick={close}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="promo-popup-title"
        className="relative grid w-full max-w-[820px] overflow-hidden bg-white shadow-2xl sm:grid-cols-[1.05fr_.95fr]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={close}
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white text-xl text-[#3a3d42] shadow"
        >
          ×
        </button>
        {config.image ? (
          <div className="relative h-48 sm:hidden">
            <img src={config.image} alt="" className="h-full w-full object-cover" />
          </div>
        ) : null}
        <div className="flex flex-col justify-center px-7 py-10 text-center sm:px-10">
          <h2 id="promo-popup-title" className="font-display text-4xl font-semibold leading-tight text-crimson sm:text-[2.6rem]">
            {config.headline}
          </h2>
          {config.body ? <p className="mx-auto mt-4 max-w-xs text-[15px] leading-6 text-[#53555a]">{config.body}</p> : null}
          {status === "done" ? (
            <p className="mt-6 text-sm font-semibold text-[#3a3d42]">{message}</p>
          ) : config.collectEmail ? (
            <form onSubmit={signup} className="mx-auto mt-7 w-full max-w-sm">
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Email"
                className="w-full border border-[#c8c8c8] px-4 py-3 text-[15px] outline-none focus:border-crimson"
              />
              <button
                type="submit"
                disabled={status === "saving"}
                className="mt-3 w-full bg-crimson py-3 text-lg font-semibold text-white hover:bg-[#9d1016] disabled:opacity-60"
              >
                {status === "saving" ? "Saving…" : config.button}
              </button>
              {message ? <p className="mt-2 text-sm text-rose-700">{message}</p> : null}
            </form>
          ) : (
            <a href={config.link || "/shop"} className="mx-auto mt-7 inline-flex bg-crimson px-8 py-3 text-lg font-semibold text-white hover:bg-[#9d1016]">
              {config.button}
            </a>
          )}
          <button type="button" onClick={close} className="mt-5 text-[15px] font-medium text-[#5a5d62] hover:underline">
            {config.dismiss}
          </button>
        </div>
        {config.image ? (
          <div className="relative hidden min-h-[420px] sm:block">
            <img src={config.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        ) : (
          <div className="hidden min-h-[420px] bg-salmon sm:block" />
        )}
      </div>
    </div>
      )}
    </>
  );
}
