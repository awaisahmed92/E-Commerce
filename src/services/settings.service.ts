import prisma from "@/lib/db";
import { normalizeThemeColor, sanitizeLogoUrl } from "@/lib/theme";

export const DEFAULT_SETTINGS: Record<string, string> = {
  storeName: "Khairpur Dates House",
  storeEmail: "farhad@khairpurdateshouse.com",
  storePhone: "0371 0300085",
  storeAddress: "International Grain and Dates Market, Khairpur Mirs (66020), Sindh – Pakistan",
  currency: "Rs.",
  taxRatePercent: "0",
  announcement: "Premium Dates from Khairpur — Worldwide Delivery & International Export",
  facebookUrl: "",
  instagramUrl: "",
  linkedinUrl: "",
  twitterUrl: "",
  whatsappNumber: "923710300085",
  orderPrefix: "BC",
  lowStockDefaultThreshold: "5",
  defaultMarginType: "percent",
  defaultMarginValue: "0",
  themeColor: "#3c2416",
  logoUrl: "",
  promoPopupEnabled: "true",
  promoPopupOffer: "first_order",
  promoPopupPercent: "15",
  promoPopupHeadline: "Get {percent}% OFF your first order!",
  promoPopupBody: "Welcome to the house. Leave your email and this saving is ready on your first order.",
  promoPopupButton: "Sign up",
  promoPopupDismiss: "No thanks",
  promoPopupImage: "/images/offer-dates.jpg",
  promoPopupCoupon: "WELCOME15",
  promoPopupLink: "/shop",
  promoPopupCollectEmail: "true",
};

function cleanSetting(key: string, value: string) {
  if (key === "themeColor") return normalizeThemeColor(value);
  if (key === "logoUrl" || key === "facebookUrl" || key === "instagramUrl" || key === "linkedinUrl") return sanitizeLogoUrl(value);
  return value;
}

function databaseConfigured() {
  return Boolean(process.env.DATABASE_URL);
}

export async function getSetting(key: string, fallback = ""): Promise<string> {
  if (!databaseConfigured()) return DEFAULT_SETTINGS[key] ?? fallback;
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? DEFAULT_SETTINGS[key] ?? fallback;
}

export async function getSettingNumber(key: string, fallback = 0): Promise<number> {
  const v = await getSetting(key, String(fallback));
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

export async function getAllSettings(): Promise<Record<string, string>> {
  if (!databaseConfigured()) return { ...DEFAULT_SETTINGS };
  const rows = await prisma.setting.findMany();
  const map: Record<string, string> = { ...DEFAULT_SETTINGS };
  rows.forEach((r) => (map[r.key] = r.value));
  return map;
}

export async function updateSettings(values: Record<string, string>) {
  for (const [key, value] of Object.entries(values)) {
    const clean = cleanSetting(key, String(value ?? ""));
    await prisma.setting.upsert({ where: { key }, update: { value: clean }, create: { key, value: clean } });
  }
}
