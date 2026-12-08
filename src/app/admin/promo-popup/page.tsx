import { requireAuth } from "@/lib/auth-helpers";
import { getAllSettings } from "@/services/settings.service";
import { listCoupons } from "@/services/coupon.service";
import PromoPopupClient from "@/components/admin/PromoPopupClient";

export const dynamic = "force-dynamic";

export default async function AdminPromoPopupPage() {
  await requireAuth();
  const [settings, coupons] = await Promise.all([getAllSettings(), listCoupons()]);
  return (
    <PromoPopupClient
      settings={settings}
      coupons={coupons.map((coupon) => ({
        id: coupon.id,
        code: coupon.code,
        type: coupon.type,
        amount: Number(coupon.amount),
        isActive: coupon.isActive,
      }))}
    />
  );
}
