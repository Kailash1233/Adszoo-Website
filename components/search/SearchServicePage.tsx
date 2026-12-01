import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { FooterSection } from "@/components/layout/sections/footer";
import EnquiryForm from "@/components/EnquiryForm";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import FaqBlock from "@/components/seo/FaqBlock";
import { CONTACT, SITE_URL, absUrl, jsonLd, waLink } from "@/lib/site";
import { DISCIPLINE, GEOLIX_URL, SearchPage, slugFor, type Discipline, type Market } from "@/lib/search-pages";

const MARKET_LABEL: Record<Market, string> = { main: "Global", chennai: "Chennai", intl: "US · UK · UAE · AU" };
const ORDER: Discipline[] = ["seo", "aeo", "geo"];

const STEPS = [
  { t: "Free audit", d: "Geolix AI-visibility score plus a search and technical review of your site." },
  { t: "Plan", d: "Priorities ranked by impact on enquiries: what to fix, write and build first." },
  { t: "Ship", d: "Our team implements: content, schema, technical fixes and citations." },
  { t: "Measure", d: "Monthly report: rankings, answers owned, AI mentions and leads." },
];

export default function SearchServicePage({ page }: { page: SearchPage }) {
  const d = DISCIPLINE[page.discipline];
  const interest = page.discipline === "seo" ? "SEO (rank on Google)" : "AEO / GEO (get recommended by AI)";
  const url = `/${page.slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.metaTitle.split(" | ")[0],
    serviceType: d.long,
    description: page.answer,
    url: absUrl(url),
    provider: { "@id": `${SITE_URL}/#localbusiness` },
    areaServed:
      page.market === "chennai"
        ? [{ "@type": "City", name: "Chennai" }]
        : page.market === "intl"
        ? ["United States", "United Kingdom", "United Arab Emirates", "Australia"].map((n) => ({ "@type": "Country", name: n }))
        : [{ "@type": "Country", name: "India" }, { "@type": "Place", name: "Worldwide" }],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${d.short} deliverables`,
      itemListElement: page.offer.map((o) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: o.title, description: o.text } })),
    },
  };

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <main className="bg-white text-black tracking-tight">
        {/* HERO */}
        <section className="relative -mt-[84px] overflow-hidden bg-gray-950 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-[#ff6321] opacity-30 blur-[120px]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-40 lg:grid-cols-[1.25fr_1fr]">
            <div>
              <div className="[&_a:hover]:text-white [&_a]:text-gray-400 [&_span]:text-gray-300">
                <Breadcrumbs items={[{ name: "SEO, AEO & GEO", href: "/seo-aeo-geo-services" }, { name: page.eyebrow, href: url }]} />
              </div>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#fdba74]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff6321]" /> {page.eyebrow}
              </span>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tighter md:text-6xl">
                {page.h1} <span className="bg-gradient-to-r from-[#ff6321] to-[#fdba74] bg-clip-text text-transparent">{page.h1Accent}</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-300">{page.answer}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={GEOLIX_URL} target="_blank" rel="noopener" className="rounded-full bg-[#ff6321] px-7 py-3.5 text-center font-semibold text-black hover:bg-[#ff7a45]">
                  Run a free AI-visibility audit
                </a>
                <a href="#enquire" className="rounded-full border border-white/25 px-7 py-3.5 text-center font-semibold hover:bg-white/10">
                  Talk to a strategist
                </a>
                <a
                  href={waLink(`Hi Adszoo, I'm interested in ${d.short} (${MARKET_LABEL[page.market]}).`, CONTACT.productWhatsApp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#25D366] px-7 py-3.5 text-center font-semibold text-black"
                >
                  WhatsApp
                </a>
              </div>
              <p className="mt-4 text-sm text-gray-400">Free audit via Geolix, our AI-visibility tool · No signup · About 40 seconds</p>
            </div>

            {/* Example score card (illustrative) */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-gray-300">Geolix AI-visibility score</p>
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-gray-300">Example</span>
              </div>
              <div className="mt-5 flex items-end gap-3">
                <span className="text-6xl font-extrabold tracking-tighter">62</span>
                <span className="mb-2 text-gray-400">/ 100</span>
              </div>
              <div className="mt-5 space-y-3">
                {[
                  ["Crawlability & AI bot access", 80],
                  ["Structured data", 55],
                  ["Content extractability", 48],
                  ["Entity authority", 35],
                  ["Local & reputation", 70],
                ].map(([k, v]) => (
                  <div key={k as string}>
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>{k}</span>
                      <span>{v}</span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full bg-white/10">
                      <div className="h-1.5 rounded-full bg-gradient-to-r from-[#ff6321] to-[#fdba74]" style={{ width: `${v}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <a href={GEOLIX_URL} target="_blank" rel="noopener" className="mt-6 block rounded-xl bg-white px-4 py-3 text-center text-sm font-semibold text-black hover:bg-gray-100">
                Get your real score free →
              </a>
            </div>
          </div>
        </section>

        {/* DISCIPLINE + MARKET SWITCHER */}
        <section className="border-b bg-white">
          <div className="mx-auto max-w-7xl px-6 py-10">
            <div className="grid gap-4 md:grid-cols-3">
              {ORDER.map((k) => {
                const dd = DISCIPLINE[k];
                const active = k === page.discipline;
                return (
                  <Link
                    key={k}
                    href={`/${slugFor(k, page.market)}`}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-2xl border p-5 transition ${
                      active ? "border-[#ff6321] bg-[#fff6ed]" : "border-gray-200 hover:-translate-y-0.5 hover:border-gray-400 hover:shadow-md"
                    }`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#c2410c]">{dd.short}</p>
                    <p className="mt-1 font-bold">{dd.long}</p>
                    <p className="mt-1 text-sm text-gray-600">{dd.tagline}</p>
                    {!active && <span className="mt-3 inline-block text-sm font-semibold text-[#c2410c]">Explore {dd.short} →</span>}
                  </Link>
                );
              })}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-gray-500">{d.short} for:</span>
              {(["main", "chennai", "intl"] as Market[]).map((m) => (
                <Link
                  key={m}
                  href={`/${slugFor(page.discipline, m)}`}
                  className={`rounded-full border px-4 py-1.5 ${m === page.market ? "border-black bg-black text-white" : "border-gray-300 hover:border-black"}`}
                >
                  {MARKET_LABEL[m]}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* WHY */}
        <section className="py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_1.4fr]">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">{page.why.title}</h2>
            <p className="text-lg leading-relaxed text-gray-700">{page.why.text}</p>
          </div>
        </section>

        {/* OFFER GRID */}
        <section className="bg-gray-50 py-20">
          <div className="mx-auto max-w-7xl px-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#c2410c]">What&apos;s included</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">Everything you need to win {d.short}</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {page.offer.map((o, i) => (
                <div key={o.title} className="group rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fff6ed] text-sm font-bold text-[#c2410c]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{o.title}</h3>
                  <p className="mt-2 text-gray-600">{o.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">How it works</h2>
            <ol className="mt-10 grid gap-5 md:grid-cols-4">
              {STEPS.map((s, i) => (
                <li key={s.t} className="relative rounded-2xl border border-gray-200 p-6">
                  <span className="text-sm font-semibold text-[#c2410c]">Step {i + 1}</span>
                  <h3 className="mt-1 text-lg font-bold">{s.t}</h3>
                  <p className="mt-2 text-gray-600">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* MARKET / PROOF BLOCK */}
        <section className="bg-[#fff6ed] py-20">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">{page.marketBlock.title}</h2>
            <p className="mt-3 max-w-3xl text-lg text-gray-700">{page.marketBlock.intro}</p>
            <div className={`mt-10 grid gap-5 ${page.marketBlock.items.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
              {page.marketBlock.items.map((it) => (
                <div key={it.title} className="rounded-2xl border border-[#ffedd5] bg-white p-6">
                  <h3 className="font-bold">{it.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-700">{it.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* GEOLIX BAND */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gray-950 p-8 text-white md:flex-row md:items-center md:p-12">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-[#fdba74]">Geolix by Adszoo</p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight md:text-3xl">See what GPT, Claude, Gemini &amp; Perplexity can read on your site</h2>
                <p className="mt-2 max-w-2xl text-gray-300">Paste a URL and get a live 0–100 AI-visibility score across ten pillars, with a ranked fix list. One free audit, no signup.</p>
              </div>
              <a href={GEOLIX_URL} target="_blank" rel="noopener" className="shrink-0 rounded-full bg-[#ff6321] px-7 py-3.5 font-semibold text-black hover:bg-[#ff7a45]">
                Run free audit →
              </a>
            </div>
          </div>
        </section>

        {/* FORM */}
        <section className="pb-20">
          <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Get a {d.short} plan for your business</h2>
              <p className="mt-4 text-lg text-gray-600">
                Tell us where you want to win and we&apos;ll send a practical plan with your free Geolix score, usually within 24 hours.
              </p>
              <ul className="mt-8 space-y-3 text-gray-700">
                <li>✓ Senior strategists, no account-manager relay</li>
                <li>✓ Reporting in enquiries, not vanity metrics</li>
                <li>✓ Website and dev team in-house, so fixes ship fast</li>
                <li>✓ {page.market === "intl" ? "Calls in your timezone, USD pricing" : "Office in Chromepet, Chennai; meet in person"}</li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-2 text-sm">
                <Link href="/seo-aeo-geo-services" className="rounded-full border border-gray-300 px-4 py-2 hover:border-[#ff6321]">SEO vs AEO vs GEO explained</Link>
                <Link href="/blogs/how-to-get-your-business-recommended-by-chatgpt" className="rounded-full border border-gray-300 px-4 py-2 hover:border-[#ff6321]">How to get recommended by ChatGPT</Link>
                <Link href="/case-study/srinivasan-chess-academy" className="rounded-full border border-gray-300 px-4 py-2 hover:border-[#ff6321]">Case study: local SEO</Link>
              </div>
            </div>
            <EnquiryForm kind="service" defaultInterest={interest} title={`Get your ${d.short} plan`} />
          </div>
        </section>

        <FaqBlock faqs={page.faqs} title={`${d.short} ${page.market === "chennai" ? "in Chennai" : page.market === "intl" ? "for the US, UK, UAE & Australia" : "services"}: FAQs`} />
      </main>
      <FooterSection />
    </>
  );
}
