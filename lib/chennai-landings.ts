// Chennai city-level service landing pages under /locations/*.
// These replace three thin, older pages (two of which showed the wrong H1).
// Content is written to match the real searches Search Console shows for each
// page, answer-first so AI assistants can quote it, with no invented results.

export interface ChennaiLanding {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  quickAnswer: string;
  intro: string;
  serviceName: string;
  serviceType: string;
  formInterest: string;
  waText: string;
  offerings: { title: string; text: string }[];
  process: { title: string; text: string }[];
  costTitle: string;
  costRows: { item: string; guide: string }[];
  costNote: string;
  industries: string[];
  mistakesTitle: string;
  mistakes: string[];
  related: { label: string; href: string }[];
  faqs: { question: string; answer: string }[];
}

const AREAS = "Chromepet, Tambaram, Velachery, OMR, T Nagar, Anna Nagar, Porur, Guindy, Ambattur and the rest of Chennai";

export const chennaiLandings: ChennaiLanding[] = [
  {
    slug: "meta-ads-agency-chennai",
    metaTitle: "Meta Ads Agency in Chennai | Facebook & Instagram Ads — Adszoo",
    metaDescription:
      "Meta ads agency in Chennai for Facebook & Instagram lead generation, WhatsApp and sales campaigns. Creatives, targeting, tracking and weekly reports. Free ad account audit.",
    keywords: [
      "meta ads agency in chennai",
      "facebook advertising agency in chennai",
      "instagram ads agency chennai",
      "instagram ads for business chennai",
      "facebook lead generation agency",
      "meta lead generation ads",
      "meta ads consultant chennai",
      "facebook ads management chennai",
      "whatsapp ads chennai",
    ],
    eyebrow: "Facebook · Instagram · WhatsApp ads",
    h1: "Meta Ads Agency in Chennai for Facebook & Instagram Lead Generation",
    quickAnswer:
      "Adszoo is a Meta ads agency in Chromepet, Chennai. We plan, design and run Facebook and Instagram ads that send leads to your WhatsApp, phone or lead form, track every enquiry, and improve the creatives weekly. Most local campaigns start with ₹15,000–₹50,000 a month in ad spend.",
    intro:
      "Facebook and Instagram are where Chennai's customers spend their scrolling time, but most ad accounts we audit are burning money on boosted posts, broad audiences and no tracking. We set campaigns up the way Meta's system actually learns: clear conversion goals, enough creative variety, and a fast follow-up so leads do not go cold.",
    serviceName: "Meta (Facebook & Instagram) ads management in Chennai",
    serviceType: "Facebook and Instagram advertising, Meta lead generation ads",
    formInterest: "Google / Meta ads",
    waText: "Hi Adszoo, I want to run Facebook / Instagram ads for my business in Chennai.",
    offerings: [
      { title: "Lead generation ads (instant forms)", text: "Meta lead forms with qualifying questions, so you get name, number and requirement in one tap, and fewer junk leads." },
      { title: "Click-to-WhatsApp ads", text: "Ads that open a WhatsApp chat with a pre-filled message. Best for clinics, real estate, education and local services in Chennai." },
      { title: "Instagram reels & story ads", text: "Short vertical creatives made for the first 2 seconds: product, offer and proof, with Tamil or English captions." },
      { title: "Retargeting", text: "Show the right follow-up to people who visited your website, watched your video or opened your form but did not enquire." },
      { title: "Sales & catalogue ads", text: "For e-commerce and D2C brands: Advantage+ shopping and catalogue ads with Meta Pixel and Conversions API tracking." },
      { title: "Tracking & reporting", text: "Meta Pixel, Conversions API, UTM tags and a weekly WhatsApp report: spend, leads, cost per lead and what we're changing." },
    ],
    process: [
      { title: "Free ad account audit", text: "We review your current account, page, pixel and past campaigns and tell you what's wasting money." },
      { title: "Offer & audience plan", text: "We pick one clear offer, the locations (for example a 5–8 km radius around your shop) and the audience signals." },
      { title: "Creatives", text: "4–8 creatives per campaign: reels, carousels and static images, written around real customer objections." },
      { title: "Launch & learn", text: "Campaigns run for 7–14 days to exit Meta's learning phase before we judge cost per lead." },
      { title: "Optimise weekly", text: "Pause losers, scale winners, refresh creatives and tighten the lead form when quality drops." },
    ],
    costTitle: "What Meta ads cost in Chennai",
    costRows: [
      { item: "Local business (clinic, salon, restaurant, coaching)", guide: "₹15,000–₹40,000 / month ad spend" },
      { item: "Real estate, interiors, education admissions", guide: "₹30,000–₹1,00,000+ / month ad spend" },
      { item: "E-commerce / D2C sales campaigns", guide: "Based on target ROAS; start with ₹30,000+" },
      { item: "Adszoo management fee", guide: "Fixed monthly fee, shared after the free audit" },
    ],
    costNote:
      "Ad spend is paid directly to Meta from your own ad account, so you keep full ownership and visibility. These are typical starting budgets for Chennai, not guarantees; cost per lead depends on your offer, category and follow-up speed.",
    industries: ["Real estate & builders", "Clinics, dental & skin care", "Schools, coaching & admissions", "Restaurants & cloud kitchens", "Interiors, modular kitchens & home services", "E-commerce & D2C brands", "Salons, gyms & wellness", "B2B suppliers & manufacturers (retargeting)"],
    mistakesTitle: "Why most Facebook ads in Chennai don't bring leads",
    mistakes: [
      "Boosting posts instead of running lead or WhatsApp campaigns with a clear goal.",
      "No Meta Pixel or Conversions API, so Meta optimises for clicks, not enquiries.",
      "One creative running for months until the audience is tired of it.",
      "Leads called back the next day; most Meta leads go cold within an hour.",
      "Targeting all of Tamil Nadu when customers only come from a few kilometres away.",
    ],
    related: [
      { label: "Meta ads management service", href: "/services/meta-ads-management" },
      { label: "Social media marketing (organic + ads)", href: "/services/social-media-marketing" },
      { label: "Google Ads agency in Chennai", href: "/locations/google-ads-agency-chennai" },
      { label: "Landing pages that convert ad traffic", href: "/services/landing-page-design" },
      { label: "Lead generation systems", href: "/services/lead-generation-systems" },
      { label: "Digital marketing agency in Chromepet", href: "/locations/digital-marketing-agency-chromepet" },
    ],
    faqs: [
      { question: "How much should I spend on Facebook ads in Chennai?", answer: "Most local Chennai businesses start with ₹15,000–₹40,000 a month in ad spend. Real estate and admissions campaigns usually need ₹30,000 or more. Start with a budget you can run for at least a month so Meta's system can learn which people enquire." },
      { question: "Are Meta lead ads or WhatsApp ads better?", answer: "Lead form ads give more volume and work well for real estate and admissions. Click-to-WhatsApp ads give fewer but warmer conversations and suit clinics, local services and retail. We often test both and keep whichever gives the lower cost per qualified lead." },
      { question: "Do you also make the ad creatives?", answer: "Yes. We write the copy and design the reels, carousels and static ads, in English or Tamil. You only need to share product photos, past work or a short video from your shop if you have them." },
      { question: "How soon will I get leads from Facebook ads?", answer: "Lead campaigns usually start bringing enquiries in the first few days. Cost per lead stabilises after 1–2 weeks once Meta's learning phase ends, and improves further as we test creatives." },
      { question: "Do I need a website to run Instagram ads?", answer: "No. Lead form and WhatsApp ads work without a website. A fast landing page helps for higher-value services and lets you retarget visitors, and we can build one if needed." },
    ],
  },
  {
    slug: "google-ads-agency-chennai",
    metaTitle: "Google Ads Agency in Chennai | PPC & Search Ads Management — Adszoo",
    metaDescription:
      "Google Ads agency in Chennai for search, call, Maps and Performance Max campaigns. High-intent keywords, landing pages and call tracking. Free Google Ads audit.",
    keywords: [
      "google ads agency in chennai",
      "google ads management chennai",
      "ppc agency chennai",
      "google ads consultant chennai",
      "google search ads chennai",
      "google ads for small business chennai",
      "performance max chennai",
    ],
    eyebrow: "Search · Call · Maps · Performance Max",
    h1: "Google Ads Agency in Chennai for Calls, Enquiries and Sales",
    quickAnswer:
      "Adszoo manages Google Ads for Chennai businesses from our Chromepet office: search ads on high-intent keywords, call ads, Google Maps (local) ads and Performance Max, with conversion tracking on calls, WhatsApp clicks and forms. Typical local budgets start at ₹20,000–₹60,000 a month in ad spend.",
    intro:
      "Google Ads reach people at the moment they search for what you sell, which makes it the fastest way to get enquiries while SEO builds up. The catch is that a badly set-up account pays for irrelevant searches. We build tight keyword groups, add negative keywords from day one and track the actions that matter: calls, WhatsApp chats and form leads.",
    serviceName: "Google Ads management in Chennai",
    serviceType: "Google Ads, PPC and search engine marketing",
    formInterest: "Google / Meta ads",
    waText: "Hi Adszoo, I want to run Google Ads for my business in Chennai.",
    offerings: [
      { title: "Search ads", text: "Ads on searches like 'aluminium windows near me' or 'dentist in Velachery', grouped tightly so each ad matches the search." },
      { title: "Call ads & call tracking", text: "Ads that ring your phone directly on mobile, with call tracking so you know which keywords bring calls." },
      { title: "Local & Google Maps ads", text: "Promote your Google Business Profile for 'near me' searches across your service radius." },
      { title: "Performance Max", text: "For e-commerce and lead generation once tracking is solid: Search, YouTube, Display and Maps in one campaign." },
      { title: "Landing pages", text: "Fast pages built for one offer, with click-to-call and WhatsApp, so the money you spend on clicks turns into enquiries." },
      { title: "Weekly search-term cleanup", text: "We review what people actually searched and block irrelevant terms so budget goes to buyers." },
    ],
    process: [
      { title: "Free Google Ads audit", text: "Wasted spend, search terms, tracking and landing pages: we show you what's leaking." },
      { title: "Keyword & competitor research", text: "Buyer-intent keywords for your services and areas, plus what competitors bid on." },
      { title: "Tracking first", text: "GA4 and Google Ads conversions for calls, WhatsApp clicks and forms before any spend." },
      { title: "Launch", text: "Small, tightly themed campaigns with strong negative keyword lists." },
      { title: "Optimise", text: "Bids, ads, keywords and landing pages improved weekly, with a plain-language report." },
    ],
    costTitle: "What Google Ads cost in Chennai",
    costRows: [
      { item: "Local services (clinics, repairs, coaching)", guide: "₹20,000–₹50,000 / month ad spend" },
      { item: "B2B manufacturers & industrial suppliers", guide: "₹30,000–₹1,00,000 / month ad spend" },
      { item: "Real estate & high-value services", guide: "₹50,000+ / month ad spend" },
      { item: "Adszoo management fee", guide: "Fixed monthly fee, shared after the free audit" },
    ],
    costNote:
      "You pay Google directly from your own Google Ads account. Cost per click in Chennai varies widely by category, from a few rupees for local services to ₹100+ for competitive B2B and real estate keywords.",
    industries: ["B2B manufacturers & industrial suppliers", "Hardware, aluminium & building materials", "Clinics & hospitals", "Real estate & builders", "Education & coaching", "Home services & repairs", "E-commerce", "Software & SaaS"],
    mistakesTitle: "Why Google Ads accounts waste money",
    mistakes: [
      "Broad-match keywords with no negative keywords, paying for job seekers and 'free' searches.",
      "No conversion tracking, so Google optimises for clicks instead of calls.",
      "Sending all ads to the homepage instead of a page that matches the search.",
      "Running ads at night when nobody answers the phone.",
      "Leaving auto-applied recommendations on, which quietly raise budgets.",
    ],
    related: [
      { label: "Google Ads management service", href: "/services/google-ads-management" },
      { label: "Meta ads agency in Chennai", href: "/locations/meta-ads-agency-chennai" },
      { label: "SEO services in Chennai", href: "/seo-services-chennai" },
      { label: "Landing page design", href: "/services/landing-page-design" },
      { label: "SEO & lead generation for manufacturers", href: "/services/seo-for-manufacturers" },
      { label: "Conversion rate optimisation", href: "/services/conversion-rate-optimization" },
    ],
    faqs: [
      { question: "What is the minimum budget for Google Ads in Chennai?", answer: "For a local business, ₹20,000 a month in ad spend is a practical minimum to collect enough data. Competitive categories like real estate or B2B industrial products usually need more. We recommend a budget after checking keyword costs in your category." },
      { question: "Google Ads or SEO: which should I start with?", answer: "Google Ads bring enquiries within days but stop when you stop paying. SEO takes 3–6 months but keeps bringing leads. Most of our clients run ads for immediate leads while SEO builds up, then reduce ad spend as organic rankings grow." },
      { question: "Will I own the Google Ads account?", answer: "Yes. The account is created in your name or linked to your business, and you pay Google directly. We work as managers on your account, so you keep all data and history." },
      { question: "Can you run Google Ads for B2B manufacturers?", answer: "Yes. We target specific product and specification searches, block retail and job-seeker searches, and send traffic to product pages with RFQ and WhatsApp buttons." },
    ],
  },
  {
    slug: "digital-marketing-agency-chennai",
    metaTitle: "Digital Marketing Agency in Chennai | SEO, Ads, Websites — Adszoo",
    metaDescription:
      "Digital marketing agency in Chennai (Chromepet): conversion-focused websites, SEO, AEO & GEO for AI search, Google & Meta ads, social media and custom software. Free audit.",
    keywords: [
      "digital marketing agency in chennai",
      "digital marketing company in chennai",
      "best digital marketing agency in chennai",
      "online marketing agency chennai",
      "digital marketing services chennai",
      "digital marketing company in chrompet",
    ],
    eyebrow: "Websites · SEO · AEO/GEO · Ads · Software",
    h1: "Digital Marketing Agency in Chennai That Measures Leads, Not Likes",
    quickAnswer:
      "Adszoo is a digital marketing agency in Chromepet, Chennai. We build conversion-focused websites, rank businesses on Google, Google Maps and AI assistants (SEO, AEO and GEO), run Google and Meta ads, manage social media and build custom software. Every plan is measured on calls, WhatsApp chats and enquiries.",
    intro:
      "Chennai businesses don't need more posts or more traffic for its own sake. They need more of the right people calling. We start with the channel closest to a buying decision for your business (Google search, Maps, ads or AI assistants), fix the website so visitors actually enquire, then add the next channel once the first is working.",
    serviceName: "Digital marketing services in Chennai",
    serviceType: "Digital marketing, SEO, paid ads, website development and social media",
    formInterest: "Not sure yet: need advice",
    waText: "Hi Adszoo, I want to grow my business in Chennai with digital marketing.",
    offerings: [
      { title: "Conversion-focused websites", text: "Fast Next.js websites with WhatsApp, call and enquiry forms placed where visitors decide.", },
      { title: "SEO & Google Maps", text: "Rank for the searches your customers make, with area pages and an active Google Business Profile." },
      { title: "AEO & GEO (AI search)", text: "Get mentioned when people ask ChatGPT, Gemini, Perplexity and Google AI Overviews for a recommendation." },
      { title: "Google & Meta ads", text: "Search, call, WhatsApp and lead ads with proper tracking, for enquiries this week rather than next quarter." },
      { title: "Social media marketing", text: "Reels, posts and community management that build trust and support your ads." },
      { title: "Custom software & products", text: "Billing, queue and listing software (Unizo, Smart Queue, PropertyGenie) and custom web or mobile apps." },
    ],
    process: [
      { title: "Free audit", text: "We check your website, Google ranking, Maps listing, AI visibility and ads, and send a short report." },
      { title: "Pick the first channel", text: "The one closest to a buying decision for your business and budget." },
      { title: "Build & launch", text: "Website fixes, pages, campaigns and tracking, usually within 2–4 weeks." },
      { title: "Measure leads", text: "Calls, WhatsApp clicks and form leads tracked in GA4 and reported monthly." },
      { title: "Expand", text: "Add the next channel once the first one is bringing consistent enquiries." },
    ],
    costTitle: "What digital marketing costs in Chennai",
    costRows: [
      { item: "Conversion-focused website", guide: "One-time project; quoted on page count and features" },
      { item: "SEO / local SEO retainer", guide: "Monthly; depends on competition and number of areas" },
      { item: "Google / Meta ads management", guide: "Monthly fee + ad spend paid directly to Google/Meta" },
      { item: "Social media management", guide: "Monthly; based on posts, reels and platforms" },
    ],
    costNote:
      "We share a fixed quote after the free audit. Use the budget option in the form below so we can suggest a plan that fits.",
    industries: ["B2B manufacturers & industrial suppliers", "Construction materials, hardware & aluminium", "Builders & real estate", "Clinics & healthcare", "Education & academies", "Restaurants & food brands", "Retail & e-commerce", "Professional services"],
    mistakesTitle: "What usually holds Chennai businesses back online",
    mistakes: [
      "A website that looks fine but has no clear WhatsApp, call or enquiry action.",
      "A Google Business Profile with few reviews and no recent posts.",
      "One generic 'Chennai' page instead of pages for each service and area customers search.",
      "Ads and posts with no tracking, so nobody knows what brings enquiries.",
      "No presence in AI assistants, which more buyers now ask before they search.",
    ],
    related: [
      { label: "SEO services in Chennai", href: "/seo-services-chennai" },
      { label: "GEO services in Chennai (AI search)", href: "/geo-services-chennai" },
      { label: "Website design in Chennai", href: "/services/website-design-chennai" },
      { label: "Meta ads agency in Chennai", href: "/locations/meta-ads-agency-chennai" },
      { label: "Google Ads agency in Chennai", href: "/locations/google-ads-agency-chennai" },
      { label: "Digital marketing agency in Chromepet", href: "/locations/digital-marketing-agency-chromepet" },
      { label: "Case studies", href: "/case-study" },
      { label: "Products: Unizo, Smart Queue, NFC cards", href: "/products" },
    ],
    faqs: [
      { question: "Where is Adszoo located in Chennai?", answer: "Adszoo's office is at Nehru Nagar, Chromepet, Chennai 600044, near Vaishnav College on GST Road. We work with businesses across Chennai and also with clients in the US, UK, UAE and Australia." },
      { question: "What does a digital marketing agency in Chennai charge?", answer: "It depends on the service. Websites are one-time projects, while SEO, ads management and social media are monthly retainers, with ad spend paid directly to Google or Meta. We give a fixed quote after a free audit of your current online presence." },
      { question: "Which digital marketing service should a small business start with?", answer: "Usually a fast website with clear WhatsApp and call buttons plus an optimised Google Business Profile. Then add Google or Meta ads for immediate leads and SEO for long-term enquiries." },
      { question: "Do you work with B2B manufacturers?", answer: "Yes. A large share of our work is SEO and lead generation for manufacturers and industrial suppliers, such as Hitech Insulation, with product pages built around the specifications buyers search for." },
    ],
  },
];

export function getChennaiLanding(slug: string) {
  return chennaiLandings.find((l) => l.slug === slug);
}

export const CHENNAI_AREAS_TEXT = AREAS;
