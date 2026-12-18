import Link from "next/link";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { FooterSection } from "@/components/layout/sections/footer";
import EnquiryForm from "@/components/EnquiryForm";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import FaqBlock from "@/components/seo/FaqBlock";
import { CHENNAI_AREAS_TEXT, type ChennaiLanding } from "@/lib/chennai-landings";
import { areaPages } from "@/lib/area-pages";
import { CONTACT, SITE_URL, absUrl, jsonLd, waLink } from "@/lib/site";

export function chennaiLandingMetadata(l: ChennaiLanding): Metadata {
  const url = `/locations/${l.slug}`;
  return {
    title: l.metaTitle,
    description: l.metaDescription,
    keywords: l.keywords,
    alternates: { canonical: url },
    openGraph: { url, title: l.metaTitle, description: l.metaDescription },
  };
}

const PROOF = [
  { label: "Srinivasan Chess Academy", href: "/case-study/srinivasan-chess-academy", text: "Local SEO across 44 Chennai localities: clicks rose from 0–3 a day to 6–14 a day from mid-October 2026." },
  { label: "Hitech Insulation (Guindy)", href: "/case-study/hitech-insulation", text: "B2B manufacturer website with product pages built around buyer specification searches." },
  { label: "Supreme Aluminium (Selaiyur)", href: "/case-study/supreme-aluminium", text: "Local SEO website with 40+ South Chennai area pages and buying guides." },
];

export default function ChennaiLandingPage({ l }: { l: ChennaiLanding }) {
  const url = absUrl(`/locations/${l.slug}`);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: l.serviceName,
    serviceType: l.serviceType,
    provider: { "@id": `${SITE_URL}/#localbusiness` },
    areaServed: { "@type": "City", name: "Chennai" },
    url,
    description: l.metaDescription,
  };

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <main className="bg-white text-black tracking-tight">
        {/* HERO */}
        <section className="bg-gradient-to-b from-[#fff6ed] to-white">
          <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
            <Breadcrumbs
              items={
                l.slug === "digital-marketing-agency-chennai"
                  ? [{ name: "Digital marketing agency in Chennai", href: `/locations/${l.slug}` }]
                  : [
                      { name: "Chennai", href: "/locations/digital-marketing-agency-chennai" },
                      { name: l.h1.split(" for ")[0], href: `/locations/${l.slug}` },
                    ]
              }
            />
            <p className="mt-6 inline-block rounded-full bg-[#ff6321]/10 px-4 py-1.5 text-sm font-semibold text-[#c2410c]">{l.eyebrow}</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tighter md:text-6xl">{l.h1}</h1>
            <p className="mt-6 max-w-4xl text-lg leading-relaxed text-gray-700">
              <strong>Quick answer:</strong> {l.quickAnswer}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={waLink(l.waText)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#25D366] px-7 py-3.5 text-center font-semibold text-black"
              >
                WhatsApp {CONTACT.productPhone}
              </a>
              <a href={CONTACT.phoneHref} className="rounded-full bg-black px-7 py-3.5 text-center font-semibold text-white">
                Call {CONTACT.phone}
              </a>
              <a href="#enquire" className="rounded-full border border-black px-7 py-3.5 text-center font-semibold">
                Get a free audit
              </a>
            </div>
            <p className="mt-4 text-sm text-gray-500">Office: {CONTACT.address.full}</p>
          </div>
        </section>

        {/* INTRO + OFFERINGS */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6">
            <p className="max-w-4xl text-lg leading-relaxed text-gray-700">{l.intro}</p>
            <h2 className="mt-12 text-3xl font-bold tracking-tight md:text-4xl">What we run for Chennai businesses</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {l.offerings.map((o) => (
                <div key={o.title} className="rounded-2xl border border-gray-200 p-6 transition hover:border-[#ff6321] hover:shadow-lg">
                  <h3 className="text-lg font-bold">{o.title}</h3>
                  <p className="mt-2 text-gray-600">{o.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="bg-gray-950 py-16 text-white">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">How it works</h2>
            <ol className="mt-10 grid gap-6 md:grid-cols-5">
              {l.process.map((p, i) => (
                <li key={p.title} className="rounded-2xl bg-white/5 p-5">
                  <span className="text-sm font-bold text-[#fdba74]">Step {i + 1}</span>
                  <h3 className="mt-2 font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm text-gray-300">{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* COST + MISTAKES */}
        <section className="py-16">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">{l.costTitle}</h2>
              <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200">
                <table className="w-full text-left text-sm">
                  <tbody>
                    {l.costRows.map((r) => (
                      <tr key={r.item} className="border-b border-gray-100 last:border-0">
                        <th scope="row" className="w-1/2 bg-gray-50 p-4 font-semibold">{r.item}</th>
                        <td className="p-4 text-gray-700">{r.guide}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-sm text-gray-500">{l.costNote}</p>
            </div>
            <div className="rounded-3xl bg-[#fff6ed] p-8">
              <h2 className="text-2xl font-bold tracking-tight">{l.mistakesTitle}</h2>
              <ul className="mt-5 space-y-3">
                {l.mistakes.map((m) => (
                  <li key={m} className="flex gap-3 text-gray-700">
                    <span className="mt-1 text-[#c2410c]">✕</span>
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* INDUSTRIES + AREAS */}
        <section className="border-y border-gray-100 py-16">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Who we work with</h2>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {l.industries.map((i) => (
                  <li key={i} className="rounded-xl bg-gray-50 px-4 py-3 text-sm">✓ {i}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Areas we serve</h2>
              <p className="mt-4 text-gray-700">
                From our office in Chromepet we work with businesses in {CHENNAI_AREAS_TEXT}, and with clients in the US, UK, UAE and Australia.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {areaPages.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/locations/${a.slug}`} className="inline-block rounded-full border border-gray-300 px-4 py-2 text-sm hover:border-[#ff6321]">
                      {a.area}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* PROOF */}
        <section className="bg-[#fff6ed] py-16">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="text-3xl font-bold tracking-tight">Chennai work you can check</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {PROOF.map((p) => (
                <Link key={p.href} href={p.href} className="rounded-2xl border border-[#ffedd5] bg-white p-6 hover:shadow-lg">
                  <h3 className="font-bold">{p.label}</h3>
                  <p className="mt-2 text-sm text-gray-600">{p.text}</p>
                  <span className="mt-3 inline-block text-sm font-semibold text-[#c2410c]">Read case study →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FORM + RELATED */}
        <section id="enquire" className="scroll-mt-24 py-16">
          <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Get a free audit</h2>
              <p className="mt-4 text-lg text-gray-600">
                Tell us about your business. We reply on WhatsApp within a working day with the three changes that will bring the most enquiries, whether or not you hire us.
              </p>
              <h3 className="mt-10 font-semibold">Related services</h3>
              <ul className="mt-3 space-y-2">
                {l.related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="font-medium text-[#c2410c] hover:underline">→ {r.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <EnquiryForm kind="service" defaultInterest={l.formInterest} title="Free audit request" />
          </div>
        </section>

        <FaqBlock faqs={l.faqs} />
      </main>
      <FooterSection />
    </>
  );
}
