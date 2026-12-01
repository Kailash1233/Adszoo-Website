import type { Metadata } from "next";
import SearchServicePage from "@/components/search/SearchServicePage";
import { getSearchPage } from "@/lib/search-pages";

const page = getSearchPage("seo-services")!;

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  keywords: page.keywords,
  alternates: { canonical: "/seo-services" },
  openGraph: { url: "/seo-services", title: page.metaTitle, description: page.metaDescription, type: "website" },
};

export default function Page() {
  return <SearchServicePage page={page} />;
}
