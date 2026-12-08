"use client";
import { useState } from "react";
import { Spinner } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

export default function NewsletterForm({ dark = false, variant = "default" }: { dark?: boolean; variant?: "default" | "footer" | "band" }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<{ loading: boolean; message?: string; error?: string }>({ loading: false });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState({ loading: true });
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const json = await res.json();
      if (json.ok) {
        setState({ loading: false, message: json.data.message });
        setEmail("");
      } else setState({ loading: false, error: json.error });
    } catch {
      setState({ loading: false, error: "Something went wrong. Try again." });
    }
  };

  return (
    <div>
      <form onSubmit={submit} className={cn("flex", variant !== "default" && "items-center gap-3")}>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className={cn(
            "w-full px-3.5 py-2.5 text-sm focus:outline-none",
            variant === "footer" && "rounded-md border border-[#d7d7d7] bg-white text-[#53555a]",
            variant === "band" && "max-w-xs rounded-md border-0 bg-white text-[#53555a]",
            variant === "default" && (dark ? "border border-cream/20 bg-transparent text-cream placeholder:text-cream/40" : "input")
          )}
        />
        <button
          disabled={state.loading}
          className={cn(
            "whitespace-nowrap transition-colors disabled:opacity-60",
            variant === "footer" && "rounded-full bg-[#4a4a4a] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#333]",
            variant === "band" && "rounded-full bg-[#ffd8c5] px-6 py-2.5 text-sm font-semibold text-[#3c2416] hover:bg-white",
            variant === "default" && "px-4 text-[11px] font-bold uppercase tracking-[0.18em]",
            variant === "default" && (dark ? "bg-cream text-ink hover:bg-sand" : "bg-crimson text-white hover:bg-[#9d1016]")
          )}
        >
          {state.loading ? <Spinner /> : variant === "default" ? "Subscribe" : "subscribe"}
        </button>
      </form>
      {state.message && <p className={cn("mt-2 text-xs", dark ? "text-emerald-300" : "text-emerald-700")}>{state.message}</p>}
      {state.error && <p className="mt-2 text-xs text-rose-500">{state.error}</p>}
    </div>
  );
}
