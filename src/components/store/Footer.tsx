import Link from "next/link";
import NewsletterForm from "./NewsletterForm";
import { BrandLogo } from "@/components/brand-logo";
import { SocialLinks } from "@/components/store/SocialLinks";
import { site } from "@/lib/content";
import { STORE_NAME } from "@/lib/utils";

export default function Footer({ settings }: { settings: Record<string, string> }) {
  const storeName = settings.storeName || STORE_NAME;
  const whatsapp = settings.whatsappNumber?.replace(/[^0-9]/g, "");
  return (
    <footer className="mt-0 text-[#53555a]">
      <div className="bg-salmon">
        <div className="container-x grid gap-12 py-14 lg:grid-cols-[1.05fr_1.35fr_0.9fr] lg:py-16">
          <div>
            <h2 className="font-display text-[1.7rem] font-normal text-[#4a4d52]">from the house</h2>
            <p className="mt-4 max-w-xs text-sm leading-6">
              Premium Aseel and selected dates, sorted by hand and packed at the source in Khairpur Mirs, Sindh.
            </p>
            <div className="mt-8">
              <BrandLogo logoUrl={settings.logoUrl} />
            </div>
            <p className="mt-8 text-sm">follow us</p>
            <SocialLinks
              plain
              className="mt-2"
              facebookUrl={settings.facebookUrl}
              instagramUrl={settings.instagramUrl}
              linkedinUrl={settings.linkedinUrl}
              whatsappNumber={settings.whatsappNumber}
            />
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h2 className="font-display text-[1.7rem] font-normal text-[#4a4d52]">on our site</h2>
              <ul className="mt-5 space-y-2.5 text-[15px] font-semibold text-crimson">
                <li><Link href="/shop" className="hover:underline">Shop all</Link></li>
                <li><Link href="/about" className="hover:underline">About us</Link></li>
                <li><Link href="/varieties" className="hover:underline">Varieties</Link></li>
                <li><Link href="/buyers" className="hover:underline">Bulk orders</Link></li>
                <li><Link href="/international-export" className="hover:underline">International export</Link></li>
                <li><Link href="/contact" className="hover:underline">Contact us</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="font-display text-[1.7rem] font-normal text-[#4a4d52]">customer care</h2>
              <ul className="mt-5 space-y-2.5 text-[15px] font-semibold text-crimson">
                <li><Link href="/track-order" className="hover:underline">Track your order</Link></li>
                <li><Link href="/account/orders" className="hover:underline">Order history</Link></li>
                <li><Link href="/quality" className="hover:underline">Quality & grades</Link></li>
                <li><Link href="/wishlist" className="hover:underline">Wishlist</Link></li>
                <li><Link href="/login" className="hover:underline">Login / register</Link></li>
                <li><a href={`mailto:${settings.storeEmail || site.email}`} className="hover:underline">Email us</a></li>
              </ul>
            </div>
          </div>

          <div>
            <h2 className="font-display text-[1.7rem] font-normal text-[#4a4d52]">newsletter</h2>
            <p className="mt-4 max-w-xs text-sm leading-6">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <p className="mt-4 text-sm leading-6">{settings.storeAddress || site.address}</p>
            <div className="mt-5">
              <NewsletterForm variant="footer" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white py-5">
        <div className="container-x flex flex-col items-center justify-between gap-3 text-center text-sm text-[#6b6e73] lg:flex-row">
          <p>© {new Date().getFullYear()} {storeName}</p>
          <p>Grown in Sindh · Packed in Khairpur</p>
        </div>
      </div>

        {whatsapp && (
          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-leaf text-white shadow-xl transition-transform hover:scale-105"
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z" />
              <path d="M9 8.5c.5 3 2 4.5 5 5" strokeLinecap="round" />
            </svg>
          </a>
        )}
    </footer>
  );
}
