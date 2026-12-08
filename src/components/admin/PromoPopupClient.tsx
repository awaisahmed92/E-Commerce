"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import ImagePicker from "@/components/admin/ImagePicker";
import { Spinner } from "@/components/ui/primitives";
import { PROMO_POPUP_OFFERS, fillPercent, type PromoPopupOffer } from "@/lib/promo-popup";

type CouponOption = { id: string; code: string; type: string; amount: number | string; isActive: boolean };

export default function PromoPopupClient({
  settings,
  coupons,
}: {
  settings: Record<string, string>;
  coupons: CouponOption[];
}) {
  const router = useRouter();
  const [values, setValues] = useState(settings);
  const [syncCoupon, setSyncCoupon] = useState(true);
  const [state, setState] = useState<{ saving: boolean; message?: string; error?: string }>({ saving: false });

  const set = (key: string, value: string) => setValues((current) => ({ ...current, [key]: value }));

  const percent = Math.max(0, Math.min(100, Number(values.promoPopupPercent) || 0));
  const previewHeadline = useMemo(
    () => fillPercent(values.promoPopupHeadline || "", percent),
    [values.promoPopupHeadline, percent]
  );

  const applyOffer = (offer: PromoPopupOffer) => {
    const preset = PROMO_POPUP_OFFERS.find((item) => item.value === offer);
    setValues((current) => ({
      ...current,
      promoPopupOffer: offer,
      promoPopupHeadline: preset?.headline || current.promoPopupHeadline,
    }));
  };

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setState({ saving: true });
    const res = await fetch("/api/admin/promo-popup", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, syncCoupon }),
    });
    const json = await res.json();
    if (!json.ok) return setState({ saving: false, error: json.error || "Could not save." });
    setState({ saving: false, message: syncCoupon && values.promoPopupCoupon ? "Saved. The popup and coupon are updated." : "Saved. The popup is updated." });
    router.refresh();
  };

  return (
    <form onSubmit={save} className="grid gap-6 xl:grid-cols-[1.15fr_.85fr]">
      <div className="admin-card space-y-4">
        <div>
          <h1 className="font-serif text-3xl">Offer popup</h1>
          <p className="mt-2 text-sm text-ink/60">
            This is the signup window on the shop. Change the percent, switch it between a first-order offer, an extra discount, or a sale, and link a coupon so checkout takes the discount off.
          </p>
        </div>

        {state.error && <p className="border border-rose-200 bg-rose-50 px-4 py-2 text-sm text-rose-700">{state.error}</p>}
        {state.message && <p className="border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-800">{state.message}</p>}

        <label className="flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" className="h-4 w-4 accent-ink" checked={values.promoPopupEnabled === "true"} onChange={(e) => set("promoPopupEnabled", e.target.checked ? "true" : "false")} />
          Show this popup on the store
        </label>

        <div>
          <label className="admin-label">Offer</label>
          <select className="admin-input max-w-sm" value={values.promoPopupOffer || "first_order"} onChange={(e) => applyOffer(e.target.value as PromoPopupOffer)}>
            {PROMO_POPUP_OFFERS.map((offer) => (
              <option key={offer.value} value={offer.value}>{offer.label}</option>
            ))}
          </select>
          <p className="mt-1.5 text-xs text-ink/50">Choosing an offer fills the headline. A first-order offer is refused at checkout if that email already has an order.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="admin-label">Discount percent</label>
            <input type="number" min={0} max={100} className="admin-input" value={values.promoPopupPercent || ""} onChange={(e) => set("promoPopupPercent", e.target.value)} />
          </div>
          <div>
            <label className="admin-label">Coupon code</label>
            <input className="admin-input" list="popup-coupons" placeholder="WELCOME15" value={values.promoPopupCoupon || ""} onChange={(e) => set("promoPopupCoupon", e.target.value.toUpperCase())} />
            <datalist id="popup-coupons">
              {coupons.map((coupon) => (
                <option key={coupon.id} value={coupon.code}>{coupon.code} · {coupon.type === "PERCENTAGE" ? `${coupon.amount}%` : coupon.amount}</option>
              ))}
            </datalist>
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" className="h-4 w-4 accent-ink" checked={syncCoupon} onChange={(e) => setSyncCoupon(e.target.checked)} />
          Save this percent onto the coupon (creates it if the code is new)
        </label>

        <div>
          <label className="admin-label">Headline</label>
          <input className="admin-input" value={values.promoPopupHeadline || ""} onChange={(e) => set("promoPopupHeadline", e.target.value)} />
          <p className="mt-1.5 text-xs text-ink/50">Use {"{percent}"} where the number should appear.</p>
        </div>
        <div>
          <label className="admin-label">Message</label>
          <textarea className="admin-input min-h-20" value={values.promoPopupBody || ""} onChange={(e) => set("promoPopupBody", e.target.value)} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="admin-label">Button</label>
            <input className="admin-input" value={values.promoPopupButton || ""} onChange={(e) => set("promoPopupButton", e.target.value)} />
          </div>
          <div>
            <label className="admin-label">Dismiss text</label>
            <input className="admin-input" value={values.promoPopupDismiss || ""} onChange={(e) => set("promoPopupDismiss", e.target.value)} />
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" className="h-4 w-4 accent-ink" checked={values.promoPopupCollectEmail !== "false"} onChange={(e) => set("promoPopupCollectEmail", e.target.checked ? "true" : "false")} />
          Ask for an email. Turn this off to send people straight to a page.
        </label>
        <div>
          <label className="admin-label">Button link (when email is off)</label>
          <input className="admin-input" placeholder="/shop" value={values.promoPopupLink || ""} onChange={(e) => set("promoPopupLink", e.target.value)} />
        </div>
        <ImagePicker label="Side photo" value={values.promoPopupImage || ""} onChange={(url) => set("promoPopupImage", url)} folder="popup" />

        <button disabled={state.saving} className="admin-btn">{state.saving ? <Spinner /> : "Save popup"}</button>
      </div>

      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-ink/40">Preview</p>
        <div className="overflow-hidden border border-line bg-white shadow-sm">
          <div className="grid sm:grid-cols-2">
            <div className="px-6 py-8 text-center">
              <p className="font-serif text-3xl font-semibold leading-tight text-[#c4161c]">{previewHeadline || "Headline"}</p>
              <p className="mt-3 text-sm text-ink/60">{values.promoPopupBody}</p>
              <div className="mx-auto mt-5 h-10 max-w-[220px] border border-line" />
              <div className="mx-auto mt-2 grid h-11 max-w-[220px] place-items-center bg-[#c4161c] text-sm font-semibold text-white">{values.promoPopupButton || "Sign-up"}</div>
              <p className="mt-3 text-sm text-ink/50">{values.promoPopupDismiss || "No Thanks"}</p>
            </div>
            <div className="min-h-56 bg-[#ffd8c5]">
              {values.promoPopupImage ? <img src={values.promoPopupImage} alt="" className="h-full w-full object-cover" /> : null}
            </div>
          </div>
        </div>
        <p className="mt-3 text-xs text-ink/50">
          {values.promoPopupEnabled === "true" ? "Live on the store after you save." : "Hidden until you turn it on and save."}
          {values.promoPopupCoupon ? ` Coupon ${values.promoPopupCoupon.toUpperCase()} is applied when someone signs up.` : " Add a coupon code if this discount should come off the order."}
        </p>
      </div>
    </form>
  );
}
