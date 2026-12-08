import { Suspense } from "react";
import Header from "@/components/store/Header";
import Footer from "@/components/store/Footer";
import NavigationLoader from "@/components/store/NavigationLoader";
import { listCategories } from "@/services/category.service";
import { getSession } from "@/lib/auth";
import { getAllSettings } from "@/services/settings.service";
import { promoPopupFromSettings } from "@/lib/promo-popup";
import PromoPopup from "@/components/store/PromoPopup";
import { ensurePopupCoupon } from "@/services/coupon.service";

export const dynamic = "force-dynamic";

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const [categories, session, settings] = await Promise.all([
    listCategories(false),
    getSession(),
    getAllSettings(),
  ]);
  await ensurePopupCoupon(settings).catch(() => undefined);
  return (
    <div className="storefront flex min-h-screen flex-col bg-white">
      <Suspense fallback={null}><NavigationLoader logoUrl={settings.logoUrl} /></Suspense>
      <Header
        categories={categories.map((c) => ({
          id: c.id,
          name: c.name,
          slug: c.slug,
          children: c.children.map((s) => ({ name: s.name, slug: s.slug })),
        }))}
        initialUser={session ? { firstName: session.firstName, lastName: session.lastName, email: session.email, role: session.role } : null}
        announcement={settings.announcement}
        storeName={settings.storeName}
        logoUrl={settings.logoUrl}
        social={{
          facebookUrl: settings.facebookUrl,
          instagramUrl: settings.instagramUrl,
          linkedinUrl: settings.linkedinUrl,
          whatsappNumber: settings.whatsappNumber,
        }}
      />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
      <PromoPopup config={promoPopupFromSettings(settings)} />
    </div>
  );
}
