import ChennaiLandingPage, { chennaiLandingMetadata } from "@/components/landing/ChennaiLandingPage";
import { getChennaiLanding } from "@/lib/chennai-landings";

const l = getChennaiLanding("digital-marketing-agency-chennai")!;

export const metadata = chennaiLandingMetadata(l);

export default function DigitalMarketingChennai() {
  return <ChennaiLandingPage l={l} />;
}
