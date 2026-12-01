import type { Metadata } from "next";
import SearchServicePage from "@/components/search/SearchServicePage";
import { getSearchPage } from "@/lib/search-pages";

const page = getSearchPage("seo-services-usa-uk-uae-australia")!;

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  keywords: page.keywords,
  alternates: { canonical: "/seo-services-usa-uk-uae-australia" },
  openGraph: { url: "/seo-services-usa-uk-uae-australia", title: page.metaTitle, description: page.metaDescription, type: "website" },
};

export default function Page() {
  return <SearchServicePage page={page} />;
}
