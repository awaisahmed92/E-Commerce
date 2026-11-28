import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { businessActivities, company, EXPORT_PATH, facilities, processSteps, productRange } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Khairpur Dates House is a Pakistan-based dates trading and supply business in the International Grain and Dates Market, Khairpur Mirs (66020), Sindh.",
};

export default function AboutPage() {
  return (
    <div className="bg-paper">
      <section className="container-x py-8 sm:py-12">
        <div className="grid min-h-[620px] overflow-hidden bg-brand lg:grid-cols-[.88fr_1.12fr]">
          <div className="flex flex-col justify-between px-7 py-10 text-paper sm:px-12 sm:py-14 lg:px-16">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/55">About Khairpur Dates House</p>
            <div className="my-16">
              <h1 className="max-w-xl font-display text-4xl leading-[1.02] tracking-tight sm:text-6xl">{company.headline}</h1>
              <p className="mt-7 text-sm font-semibold uppercase tracking-[0.16em] text-paper/70">{company.activities}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/shop" className="btn bg-amber text-white hover:bg-clay">Shop our dates</Link>
                <Link href={EXPORT_PATH} className="btn border border-paper/35 text-paper hover:bg-paper hover:text-night">International export</Link>
              </div>
            </div>
            <p className="font-display text-xl italic text-paper/55">{company.reach}</p>
          </div>
          <div className="relative min-h-[420px]">
            <Image src="/images/palms.jpg" alt="Date palms in Khairpur" fill priority className="object-cover" sizes="(min-width: 1024px) 55vw, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-night/30 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 grid grid-cols-3 gap-px bg-paper/30 text-center backdrop-blur sm:bottom-10 sm:left-10 sm:right-10">
              {[
                ["Retail", "Our own shop"],
                ["Wholesale", "Bulk supply"],
                ["Export", "From Pakistan"],
              ].map(([value, label]) => (
                <div key={value} className="bg-brand/75 px-3 py-5 text-paper">
                  <p className="font-display text-xl sm:text-2xl">{value}</p>
                  <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.18em] text-paper/55">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-16 sm:py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-leaf">Company introduction</p>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">About Us</h2>
        </div>
        <div className="space-y-6 text-base leading-8 text-night/68 lg:col-span-6 lg:col-start-7">
          {company.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="bg-sand/65 py-16 sm:py-24">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-clay">Orchards · shop · sourcing · export</p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl">What We Do</h2>
              <div className="mt-6 space-y-5 text-base leading-8 text-night/68">
                {company.whatWeDo.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="relative min-h-[320px] overflow-hidden lg:col-span-6 lg:col-start-7">
              <Image src="/images/orchard.jpg" alt="A date orchard in Khairpur" fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
          </div>

          <h3 className="mt-16 font-display text-3xl">Our Business Activities</h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {businessActivities.map((activity, index) => (
              <li key={activity.title} className="bg-paper p-6">
                <span className="font-mono text-[10px] tracking-[0.2em] text-clay">{String(index + 1).padStart(2, "0")}</span>
                <p className="mt-5 font-display text-2xl">{activity.title}</p>
                <p className="mt-3 text-sm leading-6 text-night/60">{activity.body}</p>
              </li>
            ))}
          </ul>

          <h3 className="mt-16 font-display text-3xl">Our Facilities</h3>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {facilities.map((facility, index) => (
              <li key={facility.title} className="bg-paper p-6 sm:p-8">
                <span className="font-mono text-[10px] tracking-[0.2em] text-clay">{String(index + 7).padStart(2, "0")}</span>
                <p className="mt-5 font-display text-2xl sm:text-3xl">{facility.title}</p>
                <p className="mt-3 text-sm leading-6 text-night/60">{facility.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 border-l-2 border-amber pl-6 font-display text-2xl leading-snug text-night">{company.whatWeDoClosing}</p>
        </div>
      </section>

      <section className="container-x py-16 sm:py-24">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-leaf">Our products include</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Our Products</h2>
          </div>
          <Link href="/shop" className="border-b border-night/30 pb-1 text-sm">Shop all dates</Link>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {productRange.map((product) => (
            <li key={product} className="border border-night/10 bg-white p-6 font-display text-2xl leading-snug">{product}</li>
          ))}
        </ul>
      </section>

      <section className="bg-brand py-16 text-paper sm:py-24">
        <div className="container-x">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-paper/45">Our purpose</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">Our Mission &amp; Vision</h2>
          <div className="mt-10 grid gap-px bg-paper/10 md:grid-cols-2">
            {[
              ["Our Mission", company.mission],
              ["Our Vision", company.vision],
            ].map(([title, body]) => (
              <article key={title} className="bg-brand p-6 sm:p-8">
                <h3 className="font-display text-3xl">{title}</h3>
                <p className="mt-4 leading-7 text-paper/70">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[.65fr_1.35fr]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-leaf">Where to find us</p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl">Our Location</h2>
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
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-clay">Palm to pack</p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl">Five careful steps.</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-night/60">A simple process, repeated for every lot that leaves the house.</p>
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-5">
            {processSteps.map((step) => (
              <li key={step.id} className="group relative min-h-[270px] overflow-hidden bg-paper p-6">
                <span className="font-mono text-[10px] tracking-[0.2em] text-clay">{step.id}</span>
                <h3 className="mt-12 font-display text-3xl">{step.title}</h3>
                <p className="mt-4 text-sm leading-6 text-night/60">{step.body}</p>
                <span className="absolute bottom-0 left-0 h-1 w-0 bg-leaf transition-all duration-500 group-hover:w-full" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x py-16 sm:py-24">
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="relative min-h-[420px] overflow-hidden lg:col-span-7">
            <Image src="/images/sorting.jpg" alt="Dates being hand sorted" fill className="object-cover" sizes="(min-width: 1024px) 58vw, 100vw" />
          </div>
          <div className="flex flex-col justify-center bg-leaf px-8 py-12 text-white sm:px-12 lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/55">Visit or buy from the source</p>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">There is a person behind every carton.</h2>
            <p className="mt-5 leading-7 text-white/70">Ask about a retail pack, a bulk order, or the grade that fits your use. We answer plainly.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn bg-paper text-night hover:bg-sand">Contact the house</Link>
              <Link href="/buyers" className="btn border border-white/35 text-white hover:bg-white hover:text-leaf">Bulk orders</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
