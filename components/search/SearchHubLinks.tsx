import Link from "next/link";
import { DISCIPLINE, GEOLIX_URL, slugFor, type Discipline, type Market } from "@/lib/search-pages";

const MARKETS: { m: Market; label: string }[] = [
  { m: "main", label: "Overview" },
  { m: "chennai", label: "Chennai" },
  { m: "intl", label: "US · UK · UAE · Australia" },
];

/** Hub block: links the SEO / AEO / GEO pages for every market + Geolix. */
export default function SearchHubLinks() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 pb-8">
      <div className="grid gap-4 md:grid-cols-3">
        {(["seo", "aeo", "geo"] as Discipline[]).map((d) => (
          <div key={d} className="rounded-2xl border border-black/10 bg-white p-6 text-left">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#c2410c]">{DISCIPLINE[d].short}</p>
            <h2 className="mt-1 text-lg font-bold">{DISCIPLINE[d].long}</h2>
            <p className="mt-1 text-sm text-gray-600">{DISCIPLINE[d].tagline}</p>
            <ul className="mt-4 space-y-1.5 text-sm">
              {MARKETS.map(({ m, label }) => (
                <li key={m}>
                  <Link href={`/${slugFor(d, m)}`} className="font-medium hover:text-[#c2410c]">
                    → {DISCIPLINE[d].short} {m === "main" ? "services" : `in ${label}`}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-5 text-center text-sm text-gray-600">
        Not sure where you stand?{" "}
        <a href={GEOLIX_URL} target="_blank" rel="noopener" className="font-semibold text-[#c2410c] underline">
          Run a free AI-visibility audit with Geolix
        </a>
        .
      </p>
    </section>
  );
}
