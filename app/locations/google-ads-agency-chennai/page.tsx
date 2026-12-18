import ChennaiLandingPage, { chennaiLandingMetadata } from "@/components/landing/ChennaiLandingPage";
import { getChennaiLanding } from "@/lib/chennai-landings";

const l = getChennaiLanding("google-ads-agency-chennai")!;

export const metadata = chennaiLandingMetadata(l);

export default function GoogleAdsChennai() {
  return <ChennaiLandingPage l={l} />;
}
