import type { Metadata } from "next";
import SearchServicePage from "@/components/search/SearchServicePage";
import { getSearchPage } from "@/lib/search-pages";

const page = getSearchPage("seo-services-chennai")!;

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  keywords: page.keywords,
  alternates: { canonical: "/seo-services-chennai" },
  openGraph: { url: "/seo-services-chennai", title: page.metaTitle, description: page.metaDescription, type: "website" },
};

export default function Page() {
  return <SearchServicePage page={page} />;
}
