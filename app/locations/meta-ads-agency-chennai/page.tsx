import ChennaiLandingPage, { chennaiLandingMetadata } from "@/components/landing/ChennaiLandingPage";
import { getChennaiLanding } from "@/lib/chennai-landings";

const l = getChennaiLanding("meta-ads-agency-chennai")!;

export const metadata = chennaiLandingMetadata(l);

export default function MetaAdsChennai() {
  return <ChennaiLandingPage l={l} />;
}
