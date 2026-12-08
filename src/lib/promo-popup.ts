export const PROMO_POPUP_OFFERS = [
  { value: "first_order", label: "First order", headline: "Get {percent}% OFF your first order!" },
  { value: "extra", label: "Extra discount", headline: "Extra {percent}% OFF — for a limited time" },
  { value: "sale", label: "Sale", headline: "{percent}% OFF — sale on now" },
  { value: "custom", label: "Custom promotion", headline: "{percent}% OFF" },
] as const;

export type PromoPopupOffer = (typeof PROMO_POPUP_OFFERS)[number]["value"];

export const PROMO_POPUP_KEYS = [
  "promoPopupEnabled",
  "promoPopupOffer",
  "promoPopupPercent",
  "promoPopupHeadline",
  "promoPopupBody",
  "promoPopupButton",
  "promoPopupDismiss",
  "promoPopupImage",
  "promoPopupCoupon",
  "promoPopupLink",
  "promoPopupCollectEmail",
] as const;

export type PromoPopupConfig = {
  enabled: boolean;
  offer: PromoPopupOffer;
  percent: number;
  headline: string;
  body: string;
  button: string;
  dismiss: string;
  image: string;
  coupon: string;
  link: string;
  collectEmail: boolean;
  version: string;
};

export function fillPercent(template: string, percent: number) {
  return template.replaceAll("{percent}", String(percent));
}

export function promoPopupFromSettings(settings: Record<string, string>): PromoPopupConfig {
  const offer = PROMO_POPUP_OFFERS.some((o) => o.value === settings.promoPopupOffer)
    ? (settings.promoPopupOffer as PromoPopupOffer)
    : "first_order";
  const percent = Math.max(0, Math.min(100, Number(settings.promoPopupPercent) || 0));
  const headlineTemplate = settings.promoPopupHeadline || "Get {percent}% OFF your first order!";
  const coupon = (settings.promoPopupCoupon || "").trim().toUpperCase();
  const image = settings.promoPopupImage || "";
  const body = settings.promoPopupBody || "";
  const config: PromoPopupConfig = {
    enabled: settings.promoPopupEnabled === "true",
    offer,
    percent,
    headline: fillPercent(headlineTemplate, percent),
    body,
    button: settings.promoPopupButton || "Sign-up",
    dismiss: settings.promoPopupDismiss || "No Thanks",
    image,
    coupon,
    link: settings.promoPopupLink || "/shop",
    collectEmail: settings.promoPopupCollectEmail !== "false",
    version: "",
  };
  config.version = [config.offer, config.percent, headlineTemplate, config.body, config.coupon, config.image, config.button].join("|");
  return config;
}
