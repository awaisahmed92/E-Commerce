"use client";

import { useState } from "react";
import { Spinner } from "@/components/ui/primitives";
import { exportQuantities, exportVarieties } from "@/lib/content";

const OTHER = "Other (Specify)";

export default function ExportInquiryForm({ whatsappHref, whatsappLabel }: { whatsappHref?: string; whatsappLabel?: string }) {
  const [quantity, setQuantity] = useState("");
  const [state, setState] = useState<{ loading: boolean; message?: string; error?: string }>({ loading: false });

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const other = String(data.get("quantityOther") || "").trim();
    setState({ loading: true });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          intent: "export",
          product: data.get("variety"),
          quantity: quantity === OTHER ? `Other: ${other}` : quantity,
          message: data.get("message"),
        }),
      });
      const json = await response.json();
      if (json.ok) setState({ loading: false, message: json.data.message });
      else setState({ loading: false, error: json.error || "The inquiry could not be sent. Please try again." });
    } catch {
      setState({ loading: false, error: "The inquiry could not be sent. Check your connection and try again." });
    }
  };

  if (state.message) {
    return (
      <div className="border border-emerald-200 bg-emerald-50 p-6 text-sm text-emerald-800" role="status">
        {state.message}
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="export-name">Name</label>
          <input id="export-name" name="name" required minLength={2} className="input" placeholder="Your name" autoComplete="name" />
        </div>
        <div>
          <label className="label" htmlFor="export-email">Email</label>
          <input id="export-email" name="email" type="email" required className="input" placeholder="you@company.com" autoComplete="email" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="export-variety">Required Dates Variety</label>
          <select id="export-variety" name="variety" required className="select" defaultValue="">
            <option value="" disabled>Select a variety</option>
            {exportVarieties.map((variety) => (
              <option key={variety} value={variety}>{variety}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="export-quantity">Required Quantity (MT)</label>
          <select id="export-quantity" required className="select" value={quantity} onChange={(event) => setQuantity(event.target.value)}>
            <option value="" disabled>Select a quantity</option>
            {exportQuantities.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
            <option value={OTHER}>{OTHER}</option>
          </select>
        </div>
      </div>
      {quantity === OTHER ? (
        <div>
          <label className="label" htmlFor="export-quantity-other">Other (Specify)</label>
          <input id="export-quantity-other" name="quantityOther" required maxLength={60} className="input" placeholder="For example, 50 MT" />
        </div>
      ) : null}
      <div>
        <label className="label" htmlFor="export-message">Message</label>
        <textarea
          id="export-message"
          name="message"
          maxLength={4000}
          className="textarea min-h-[140px]"
          placeholder="Destination country, packing and any other requirement."
        />
      </div>
      {state.error ? <p className="text-sm text-rose-600" role="alert">{state.error}</p> : null}
      <div className="flex flex-wrap items-center gap-3">
        <button disabled={state.loading} className="btn-primary">
          {state.loading ? <Spinner /> : "Send Inquiry"}
        </button>
        {whatsappHref ? (
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-outline">
            WhatsApp{whatsappLabel ? ` ${whatsappLabel}` : ""}
          </a>
        ) : null}
      </div>
    </form>
  );
}
