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
    <div className="bg-white text-[#53555a]">
      <section className="relative min-h-[640px] overflow-hidden bg-[#2c211c] text-white">
        <Image src="/images/palms.jpg" alt="Date palms in Khairpur" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/20" />
        <div className="container-x relative flex min-h-[640px] flex-col justify-end py-16 sm:py-20">
          <p className="text-sm uppercase tracking-[0.22em] text-white/75">About Khairpur Dates House</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-normal leading-[1.05] sm:text-7xl">{company.headline}</h1>
          <p className="mt-5 max-w-xl text-lg text-white/85">{company.activities}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="btn-primary">Shop our dates</Link>
            <Link href={EXPORT_PATH} className="btn border border-white/70 text-white hover:bg-white hover:text-[#2f3135]">International export</Link>
          </div>
          <p className="mt-10 font-display text-2xl text-white/80">{company.reach}</p>
        </div>
      </section>

      <section className="container-x grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <h2 className="font-display text-5xl font-normal text-[#3a3d42]">About Us</h2>
        </div>
        <div className="space-y-6 text-[17px] leading-8 lg:col-span-7 lg:col-start-6">
          {company.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="bg-[#faf7f4] py-16 sm:py-24">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-5xl font-normal text-[#3a3d42]">What We Do</h2>
            <div className="mt-6 space-y-5 text-[17px] leading-8">
              {company.whatWeDo.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="relative min-h-[380px] overflow-hidden rounded-3xl">
            <Image src="/images/orchard.jpg" alt="A date orchard in Khairpur" fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </div>

        <div className="container-x mt-16">
          <h3 className="font-display text-4xl font-normal text-crimson">Our Business Activities</h3>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {businessActivities.map((activity) => (
              <li key={activity.title} className="rounded-3xl bg-white p-7 shadow-sm">
                <p className="font-display text-2xl text-[#3a3d42]">{activity.title}</p>
                <p className="mt-3 text-[15px] leading-7">{activity.body}</p>
              </li>
            ))}
          </ul>

          <h3 className="mt-16 font-display text-4xl font-normal text-crimson">Our Facilities</h3>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {facilities.map((facility) => (
              <li key={facility.title} className="rounded-3xl bg-peach/70 p-8">
                <p className="font-display text-3xl text-[#3a3d42]">{facility.title}</p>
                <p className="mt-4 text-[15px] leading-7">{facility.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 font-display text-3xl leading-snug text-[#3a3d42]">{company.whatWeDoClosing}</p>
        </div>
      </section>

      <section className="container-x py-16 sm:py-24">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <h2 className="font-display text-5xl font-normal text-[#3a3d42]">Our Products</h2>
          <Link href="/shop" className="text-crimson">Shop all dates</Link>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {productRange.map((product) => (
            <li key={product} className="rounded-2xl border border-black/5 bg-[#faf7f4] px-6 py-7 font-display text-2xl leading-snug text-[#3a3d42]">{product}</li>
          ))}
        </ul>
      </section>

      <section className="container-x grid gap-5 pb-16 md:grid-cols-2 sm:pb-24">
        {[
          ["Our Mission", company.mission, "bg-crimson text-white"],
          ["Our Vision", company.vision, "bg-lagoon text-white"],
        ].map(([title, body, tone]) => (
          <article key={title} className={`rounded-3xl p-8 sm:p-10 ${tone}`}>
            <h2 className="font-display text-4xl font-normal">{title}</h2>
            <p className="mt-4 text-lg leading-8 text-white/90">{body}</p>
          </article>
        ))}
      </section>

      <section className="bg-[#faf7f4] py-16 sm:py-24">
        <div className="container-x">
          <h2 className="font-display text-5xl font-normal text-[#3a3d42]">Our Location</h2>
          <dl className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              ["Location", company.location],
              ["Business Activities", company.activities],
              ["Export Origin", company.exportOrigin],
            ].map(([label, value]) => (
              <div key={label} className="rounded-3xl bg-white p-7">
                <dt className="text-sm uppercase tracking-[0.16em] text-crimson">{label}</dt>
                <dd className="mt-4 font-display text-2xl leading-snug text-[#3a3d42]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-x py-16 sm:py-24">
        <div className="max-w-2xl">
          <h2 className="font-display text-5xl font-normal text-[#3a3d42]">Five careful steps.</h2>
          <p className="mt-4 text-lg leading-8">A simple process, repeated for every lot that leaves the house.</p>
        </div>
        <ol className="mt-10 grid gap-4 md:grid-cols-5">
          {processSteps.map((step) => (
            <li key={step.title} className="rounded-3xl bg-[#faf7f4] p-6">
              <h3 className="font-display text-3xl text-[#3a3d42]">{step.title}</h3>
              <p className="mt-4 text-sm leading-6">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-x pb-20">
        <div className="grid overflow-hidden rounded-3xl lg:grid-cols-2">
          <div className="relative min-h-[380px]">
            <Image src="/images/sorting.jpg" alt="Dates being hand sorted" fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
          <div className="flex flex-col justify-center bg-peach px-8 py-12 text-[#3a3d42] sm:px-12">
            <h2 className="font-display text-4xl font-normal leading-tight sm:text-5xl">There is a person behind every carton.</h2>
            <p className="mt-5 text-lg leading-8">Ask about a retail pack, a bulk order, or the grade that fits your use. We answer plainly.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">Contact the house</Link>
              <Link href="/buyers" className="btn border border-[#3a3d42] text-[#3a3d42] hover:bg-[#3a3d42] hover:text-white">Bulk orders</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
