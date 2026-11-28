import type { Metadata } from "next";
import Image from "next/image";
import ExportInquiryForm from "@/components/store/ExportInquiryForm";
import { company, facilities, productRange, site } from "@/lib/content";
import { getAllSettings } from "@/services/settings.service";

export const metadata: Metadata = {
  title: "International B2B Export",
  description:
    "Premium Aseel dates from Khairpur, Pakistan. Wholesale supply and bulk export orders for importers, wholesalers and distributors.",
};

/** 923710300085 → +92 371 0300085 */
function formatWhatsapp(digits: string) {
  if (digits.length === 12 && digits.startsWith("92")) return `+92 ${digits.slice(2, 5)} ${digits.slice(5)}`;
  return `+${digits}`;
}

export default async function InternationalExportPage() {
  const settings = await getAllSettings();
  const email = settings.storeEmail || site.email;
  const whatsappDigits = (settings.whatsappNumber || site.whatsapp).replace(/[^0-9]/g, "");
  const whatsappHref = `https://wa.me/${whatsappDigits}`;
  const whatsappLabel = formatWhatsapp(whatsappDigits);

  return (
    <div className="bg-paper">
      <section className="container-x py-8 sm:py-12">
        <div className="relative min-h-[570px] overflow-hidden">
          <Image src="/images/gallery-ship.jpg" alt="A container ship carrying export cargo" fill priority className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-night/90 via-night/60 to-night/15" />
          <div className="relative flex min-h-[570px] items-center px-7 py-16 sm:px-12 lg:px-16">
            <div className="max-w-2xl text-white">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/70">Premium Aseel Dates from Khairpur, Pakistan.</p>
              <h1 className="mt-5 font-display text-5xl leading-[.94] tracking-tight sm:text-7xl">International B2B Export</h1>
              <p className="mt-7 text-sm font-semibold uppercase tracking-[0.16em] text-white/85">{company.tagline}</p>
              <p className="mt-3 font-display text-2xl italic text-white/80">{company.reach}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#inquiry" className="btn bg-amber text-white hover:bg-clay">Request a Wholesale Quote</a>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn border border-white/40 text-white hover:bg-white hover:text-night">
                  WhatsApp {whatsappLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-16 sm:py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-leaf">Company introduction</p>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">About Khairpur Dates House</h2>
          <p className="mt-6 border-l-2 border-amber pl-6 font-display text-2xl leading-snug text-night">{company.headline}</p>
        </div>
        <div className="space-y-6 text-base leading-8 text-night/68 lg:col-span-6 lg:col-start-7">
          {company.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="bg-sand/65 py-16 sm:py-24">
        <div className="container-x">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-clay">Our products include</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Our Product Range</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {productRange.map((product) => (
              <li key={product} className="border border-night/10 bg-paper p-6 font-display text-2xl leading-snug">
                {product}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-brand py-16 text-paper sm:py-24">
        <div className="container-x grid gap-px bg-paper/10 md:grid-cols-3">
          {[
            ["Our Business Approach", company.approach],
            ["Our Mission", company.mission],
            ["Our Vision", company.vision],
          ].map(([title, body]) => (
            <article key={title} className="bg-brand p-6 sm:p-8">
              <h2 className="font-display text-3xl">{title}</h2>
              <p className="mt-4 text-sm leading-7 text-paper/70">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-x py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[.65fr_1.35fr]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-leaf">Export origin · Pakistan</p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl">Our Business</h2>
            <a href="#inquiry" className="btn-primary mt-8">Request a Wholesale Quote</a>
          </div>
          <dl className="grid gap-px border border-night/10 bg-night/10 sm:grid-cols-3">
            {[
              ["Location", company.location],
              ["Business Activities", company.activities],
              ["Export Origin", company.exportOrigin],
            ].map(([label, value]) => (
              <div key={label} className="bg-white p-6 sm:p-8">
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-clay">{label}</dt>
                <dd className="mt-4 font-display text-2xl leading-snug">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-sand/65 py-16 sm:py-24">
        <div className="container-x">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-clay">Ready to ship · Packed in Khairpur</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Our Facilities</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {facilities.map((facility, index) => (
              <li key={facility.title} className="bg-paper p-6 sm:p-8">
                <span className="font-mono text-[10px] tracking-[0.2em] text-clay">{String(index + 7).padStart(2, "0")}</span>
                <p className="mt-5 font-display text-2xl sm:text-3xl">{facility.title}</p>
                <p className="mt-3 text-sm leading-6 text-night/60">{facility.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 border border-night/10 bg-paper p-6 sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-clay">05 Export packaging</p>
            <h3 className="mt-3 font-display text-3xl">Export Packaging</h3>
            <p className="mt-4 max-w-3xl text-base leading-8 text-night/68">{company.exportPackaging}</p>
          </div>
        </div>
      </section>

      <section id="inquiry" className="container-x scroll-mt-28 pb-16 sm:pb-24">
        <div className="grid overflow-hidden border border-night/10 bg-white lg:grid-cols-[.72fr_1.28fr]">
          <div className="bg-leaf p-7 text-white sm:p-10 lg:p-12">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/60">Wholesale Supply | Bulk Orders</p>
            <h2 className="mt-3 font-display text-4xl">Export Inquiry Form</h2>
            <p className="mt-4 text-sm leading-6 text-white/75">
              Tell us the variety and the quantity you need. We reply with availability and the next step.
            </p>
            <dl className="mt-10 space-y-6 text-sm">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">Email</dt>
                <dd className="mt-2">
                  <a href={`mailto:${email}`} className="break-all font-display text-xl hover:underline">{email}</a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">WhatsApp</dt>
                <dd className="mt-2">
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="font-display text-xl hover:underline">{whatsappLabel}</a>
                </dd>
              </div>
            </dl>
          </div>
          <div className="p-7 sm:p-10 lg:p-12">
            <ExportInquiryForm whatsappHref={whatsappHref} whatsappLabel={whatsappLabel} />
          </div>
        </div>
      </section>

      <section className="border-t border-night/10 bg-off py-14 text-center">
        <p className="font-display text-3xl sm:text-4xl">Khairpur Dates House</p>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.28em] text-mist">{company.reach}</p>
      </section>
    </div>
  );
}
