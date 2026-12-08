import { handle, ok, fail, requirePermission, audit } from "@/lib/api";
import { PROMO_POPUP_KEYS } from "@/lib/promo-popup";
import { getAllSettings, updateSettings } from "@/services/settings.service";
import { createCoupon, updateCoupon } from "@/services/coupon.service";
import prisma from "@/lib/db";

export const PUT = handle(async (req: Request) => {
  const auth = await requirePermission("settings.manage");
  if ("response" in auth) return auth.response;
  const body = await req.json();

  const values: Record<string, string> = {};
  for (const key of PROMO_POPUP_KEYS) {
    if (key in body) values[key] = String(body[key] ?? "");
  }
  values.promoPopupCoupon = (values.promoPopupCoupon || "").trim().toUpperCase();
  const percent = Math.max(0, Math.min(100, Number(values.promoPopupPercent) || 0));
  values.promoPopupPercent = String(percent);

  if (body.syncCoupon && values.promoPopupCoupon) {
    const code = values.promoPopupCoupon;
    if (code.length < 3) return fail("Coupon code must be at least 3 characters.");
    const payload = {
      code,
      description: (values.promoPopupHeadline || "").replaceAll("{percent}", String(percent)),
      type: "PERCENTAGE" as const,
      amount: percent,
      usagePerCustomer: values.promoPopupOffer === "first_order" ? 1 : null,
      appliesTo: "ALL" as const,
      productIds: [] as string[],
      categoryIds: [] as string[],
      isActive: true,
    };
    const existing = await prisma.coupon.findUnique({ where: { code } });
    if (existing) await updateCoupon(existing.id, payload);
    else await createCoupon(payload);
  }

  await updateSettings(values);
  await audit(auth.session.id, "update", "promo-popup", null, values.promoPopupCoupon || values.promoPopupOffer);
  return ok({ settings: await getAllSettings() });
});
