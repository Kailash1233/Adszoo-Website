import type { Metadata } from "next";
import SearchServicePage from "@/components/search/SearchServicePage";
import { getSearchPage } from "@/lib/search-pages";

const page = getSearchPage("geo-services-usa-uk-uae-australia")!;

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  keywords: page.keywords,
  alternates: { canonical: "/geo-services-usa-uk-uae-australia" },
  openGraph: { url: "/geo-services-usa-uk-uae-australia", title: page.metaTitle, description: page.metaDescription, type: "website" },
};

export default function Page() {
  return <SearchServicePage page={page} />;
}
