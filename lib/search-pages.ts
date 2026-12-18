// Nine pages: SEO, AEO and GEO × (main, Chennai, international: US/UK/UAE/AU).
// Each page cross-links to the other two disciplines in the same market and to
// Geolix (https://geolix.adszoo.in), our free AI-visibility audit tool.

export type Discipline = "seo" | "aeo" | "geo";
export type Market = "main" | "chennai" | "intl";

export interface SearchPage {
  slug: string;
  discipline: Discipline;
  market: Market;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  h1Accent: string;
  answer: string; // answer-first paragraph (AEO)
  why: { title: string; text: string };
  offer: { title: string; text: string }[];
  marketBlock: { title: string; intro: string; items: { title: string; text: string }[] };
  faqs: { question: string; answer: string }[];
}

export const GEOLIX_URL = "https://geolix.adszoo.in/";

export const DISCIPLINE = {
  seo: { short: "SEO", long: "Search Engine Optimisation", tagline: "Rank on Google & Bing", base: "seo-services" },
  aeo: { short: "AEO", long: "Answer Engine Optimisation", tagline: "Be the answer in AI Overviews & voice", base: "aeo-services" },
  geo: { short: "GEO", long: "Generative Engine Optimisation", tagline: "Get recommended by ChatGPT, Gemini & Perplexity", base: "geo-services" },
} as const;

export function slugFor(d: Discipline, m: Market) {
  const base = DISCIPLINE[d].base;
  return m === "main" ? base : m === "chennai" ? `${base}-chennai` : `${base}-usa-uk-uae-australia`;
}

const INTL_COUNTRIES = (d: string) => [
  { title: "United States", text: `US buyers compare vendors in AI assistants before they ever visit a site. We run ${d} programmes in US English, align with US-timezone reporting calls, and track visibility in the US index.` },
  { title: "United Kingdom", text: `UK English spelling, .co.uk competitors and Google UK SERPs. We keep weekly overlap with UK working hours from India (IST is 4.5–5.5 hours ahead).` },
  { title: "United Arab Emirates", text: `Dubai and Abu Dhabi markets are bilingual and mobile-first. We optimise English content, Google Business Profiles in Dubai and Arabic-friendly structured data where needed.` },
  { title: "Australia", text: `Australian English, Google.com.au results and local citations for Sydney, Melbourne, Brisbane and Perth. Our IST working day overlaps with Australian afternoons.` },
];

export const searchPages: SearchPage[] = [
  // ============================ SEO ============================
  {
    slug: slugFor("seo", "main"),
    discipline: "seo",
    market: "main",
    metaTitle: "SEO Services That Bring Enquiries, Not Just Traffic | Adszoo",
    metaDescription:
      "Technical SEO, content and local SEO built around buyer intent: rank for the searches that turn into calls, RFQs and sales. Free Geolix audit included. Chennai-based, serving India, US, UK, UAE & Australia.",
    keywords: ["SEO services", "SEO agency", "B2B SEO", "technical SEO", "local SEO", "SEO for manufacturers"],
    eyebrow: "SEO · Search Engine Optimisation",
    h1: "SEO that ranks the pages",
    h1Accent: "your buyers actually search for",
    answer:
      "SEO (search engine optimisation) is making your website the best, fastest and clearest answer for the searches your buyers type into Google and Bing. Adszoo's SEO combines technical fixes, buyer-intent content, local SEO and structured data, and it's measured in enquiries, not just rankings.",
    why: {
      title: "Why SEO still matters in the AI era",
      text: "AI Overviews, ChatGPT and Perplexity all lean on pages that already rank and are easy to extract. Strong SEO is the foundation that AEO and GEO build on. Without it, AI has nothing trustworthy to quote.",
    },
    offer: [
      { title: "Technical SEO audit", text: "Indexing, canonicals, Core Web Vitals, sitemaps, redirects. We fix what silently blocks rankings." },
      { title: "Buyer-intent keyword map", text: "Every page mapped to a search that signals buying intent, not vanity traffic." },
      { title: "Content that converts", text: "Service, product and location pages plus guides that answer real questions and end in a clear next step." },
      { title: "Local SEO & Google Maps", text: "Business Profile optimisation, reviews, citations and area pages for 'near me' searches." },
      { title: "Structured data", text: "Organization, LocalBusiness, Service, FAQ and Breadcrumb schema so search engines understand you." },
      { title: "Reporting in leads", text: "GA4 and Search Console tracking of calls, WhatsApp clicks and forms, page by page." },
    ],
    marketBlock: {
      title: "Proof from our own work",
      intro: "We practise on real businesses first.",
      items: [
        { title: "Srinivasan Chess Academy", text: "164 Google clicks in 3 months and rankings across most Chennai localities, with a sharp rise from mid-October 2026." },
        { title: "Hitech Insulation", text: "Spec-led product pages for a pressboard manufacturer since 1977, built to rank for procurement searches." },
        { title: "Supreme Aluminium", text: "40+ area pages and 11 product categories for an aluminium hardware wholesaler." },
      ],
    },
    faqs: [
      { question: "How long does SEO take to show results?", answer: "Technical fixes and new pages usually show impressions in 4–8 weeks. Competitive keywords typically need 4–6 months of consistent work. Niche and local searches often move faster." },
      { question: "What's the difference between SEO, AEO and GEO?", answer: "SEO ranks your pages in search results. AEO (answer engine optimisation) makes your content the direct answer in featured snippets, AI Overviews and voice. GEO (generative engine optimisation) gets your brand cited and recommended inside ChatGPT, Gemini and Perplexity. They build on each other." },
      { question: "Do you guarantee #1 rankings?", answer: "No honest agency can. We commit to a clear plan, transparent monthly reporting and measurable progress in impressions, rankings and enquiries." },
      { question: "Can you work with clients outside India?", answer: "Yes. We run SEO for clients in the US, UK, UAE and Australia remotely, with reporting calls that overlap your working hours." },
    ],
  },
  {
    slug: slugFor("seo", "chennai"),
    discipline: "seo",
    market: "chennai",
    metaTitle: "SEO Services in Chennai | SEO Company in Chromepet — Adszoo",
    metaDescription:
      "SEO company in Chennai (Chromepet) for local businesses, manufacturers and service brands: Google Maps rankings, area pages and technical SEO that bring calls. Free Geolix audit. WhatsApp +91 81900 69737.",
    keywords: ["SEO services in Chennai", "SEO company Chennai", "SEO agency Chennai", "local SEO Chennai", "SEO Chromepet", "SEO Tambaram"],
    eyebrow: "SEO · Chennai",
    h1: "SEO services in Chennai",
    h1Accent: "that bring calls, not just clicks",
    answer:
      "Adszoo is an SEO company in Chromepet, Chennai. We help Chennai businesses rank on Google and Google Maps for the exact searches their customers use, area by area, from GST Road and OMR to Anna Nagar and T Nagar, and we turn that visibility into phone calls and WhatsApp enquiries.",
    why: {
      title: "Why Chennai SEO needs area-level pages",
      text: "Chennai buyers search hyper-locally: 'dentist in Velachery', 'UPVC windows Tambaram', 'chess classes near me'. One generic 'Chennai' page rarely wins. We build area and service pages that match how your customers actually search.",
    },
    offer: [
      { title: "Google Maps top-3 push", text: "Business Profile categories, photos, posts, Q&A and a steady review system (NFC tap cards included)." },
      { title: "Area pages that rank", text: "Dedicated pages for the localities you serve, each with genuinely local content." },
      { title: "Tamil + English content", text: "Bilingual pages and Business Profiles where your customers prefer Tamil." },
      { title: "Technical SEO", text: "Fast, mobile-first sites with clean indexing, schema and Core Web Vitals that pass." },
      { title: "Manufacturer & B2B SEO", text: "Spec-led product pages for Chennai's industrial belt: Guindy, Ambattur, Sriperumbudur, Oragadam." },
      { title: "Meet in person", text: "Walk into our Chromepet office or we'll come to you. No call centre." },
    ],
    marketBlock: {
      title: "Chennai results you can check",
      intro: "Local businesses we've ranked, all within Chennai.",
      items: [
        { title: "Srinivasan Chess Academy (Chromepet)", text: "44 locality pages; ranking for chess-class searches across most Chennai areas." },
        { title: "Supreme Aluminium (Selaiyur)", text: "40+ South Chennai area pages for an aluminium wholesaler." },
        { title: "KVM Agencies (Chengalpattu)", text: "Bilingual site with 18 area pages and a material calculator." },
      ],
    },
    faqs: [
      { question: "Which is the best SEO company in Chennai?", answer: "Look for an agency that shows real Chennai rankings, reports in enquiries (not just traffic), and builds area-level pages. Adszoo's Chennai clients include Srinivasan Chess Academy, Supreme Aluminium and KVM Agencies, and you can visit us in Chromepet." },
      { question: "How much does SEO cost in Chennai?", answer: "It depends on competition, the number of services and areas you target, and your website's condition. We share a fixed monthly plan after a free audit. Use the form to tell us your budget range." },
      { question: "Do you do local SEO for small shops?", answer: "Yes. Google Maps optimisation, reviews and a few strong area pages are often enough for a shop or clinic to start getting calls." },
      { question: "Where is your office?", answer: "43, Ramachandra Road, Nehru Nagar, Chromepet, Chennai 600044, near Vaishnav College on GST Road." },
    ],
  },
  {
    slug: slugFor("seo", "intl"),
    discipline: "seo",
    market: "intl",
    metaTitle: "SEO Services for the US, UK, UAE & Australia | Offshore SEO Agency — Adszoo",
    metaDescription:
      "Senior, white-glove SEO from India for businesses in the USA, UK, UAE and Australia: technical SEO, content and AI-ready structured data, reported in leads. Timezone-friendly calls. Free Geolix AI audit.",
    keywords: ["SEO agency USA", "SEO services UK", "SEO company Dubai", "SEO agency Australia", "offshore SEO agency India", "white label SEO"],
    eyebrow: "SEO · US · UK · UAE · Australia",
    h1: "SEO for the US, UK, UAE & Australia",
    h1Accent: "senior team, India-based value",
    answer:
      "Adszoo runs SEO for businesses in the United States, United Kingdom, UAE and Australia from Chennai, India. You get senior strategists and developers who fix technical SEO, publish expert content and add AI-ready structured data, with reporting in leads and calls that overlap your working hours.",
    why: {
      title: "Why work with an India-based SEO team",
      text: "You get the same technical depth as a local agency at a fraction of the cost, plus a team that also builds websites and software. Fixes ship in days, not tickets in a queue.",
    },
    offer: [
      { title: "Technical SEO for modern stacks", text: "Next.js, Shopify, WordPress, Webflow: rendering, indexing, Core Web Vitals and redirects done right." },
      { title: "Market-specific keyword research", text: "US, UK, AU spelling and intent; Google.com, .co.uk, .com.au and UAE SERPs tracked separately." },
      { title: "Expert content", text: "Briefs and articles reviewed for E-E-A-T, with named authors and sources." },
      { title: "White-label for agencies", text: "We deliver SEO under your agency's brand, with your reporting templates." },
      { title: "AI-ready schema", text: "Structured data that also feeds AI Overviews and assistants (see AEO & GEO)." },
      { title: "Timezone-friendly", text: "Weekly calls in your hours; async updates on Slack, email or WhatsApp." },
    ],
    marketBlock: { title: "How we work in each market", intro: "One team, four markets, each with its own search habits.", items: INTL_COUNTRIES("SEO") },
    faqs: [
      { question: "Can an Indian agency rank my US or UK business?", answer: "Yes. Rankings depend on your site, content and authority, not the agency's location. We track US, UK, UAE and Australian results separately and report in your timezone." },
      { question: "Do you offer white-label SEO for agencies?", answer: "Yes. We deliver SEO, technical fixes and content under your brand for agencies in the US, UK, UAE and Australia." },
      { question: "How do you price international SEO?", answer: "Monthly retainers in USD after a free audit, scoped by the number of pages, markets and competitiveness." },
      { question: "Which timezone do you work in?", answer: "IST (UTC+5:30). We schedule calls in overlapping hours: mornings for the US, afternoons for the UK and UAE, and early afternoons for Australia." },
    ],
  },
  // ============================ AEO ============================
  {
    slug: slugFor("aeo", "main"),
    discipline: "aeo",
    market: "main",
    metaTitle: "AEO Services: Answer Engine Optimisation for AI Overviews, Snippets & Voice | Adszoo",
    metaDescription:
      "Answer Engine Optimisation (AEO): become the direct answer in Google AI Overviews, featured snippets, People Also Ask and voice assistants. Answer-first content + schema. Free Geolix audit.",
    keywords: ["AEO services", "answer engine optimization", "AI Overviews optimization", "featured snippet optimization", "voice search optimization", "AEO agency"],
    eyebrow: "AEO · Answer Engine Optimisation",
    h1: "Be the answer,",
    h1Accent: "not one of ten blue links",
    answer:
      "AEO (answer engine optimisation) structures your content so search and AI systems can lift it as the direct answer: Google AI Overviews, featured snippets, People Also Ask boxes and voice assistants. Adszoo rewrites key pages answer-first, adds FAQ and entity schema, and tracks which questions you now own.",
    why: {
      title: "Why AEO now",
      text: "A growing share of searches end on the results page, because the answer is already shown. If your content isn't the one being quoted, a competitor's is. AEO wins that spot.",
    },
    offer: [
      { title: "Question research", text: "The exact questions your buyers ask, mined from People Also Ask, forums, sales calls and AI prompts." },
      { title: "Answer-first rewrites", text: "40–60 word direct answers under clear headings, then the detail, the format answer engines lift." },
      { title: "FAQ & HowTo schema", text: "Structured data that tells machines which text is the answer." },
      { title: "Entity clarity", text: "Consistent business facts across your site, Google Business Profile and directories." },
      { title: "Comparison & cost pages", text: "The 'X vs Y' and 'how much does it cost' pages AI loves to quote." },
      { title: "Snippet & AI Overview tracking", text: "We report which answers you own, and which you've lost." },
    ],
    marketBlock: {
      title: "Where AEO shows up",
      intro: "One well-structured answer can appear in many places.",
      items: [
        { title: "Google AI Overviews", text: "The AI summary at the top of Google, built from pages it trusts and can extract." },
        { title: "Featured snippets & PAA", text: "The answer box and 'People also ask' questions." },
        { title: "Voice assistants", text: "Google Assistant, Siri and Alexa read one answer, so it needs to be yours." },
      ],
    },
    faqs: [
      { question: "What is AEO?", answer: "AEO (answer engine optimisation) is the practice of structuring content so search engines and AI systems use it as the direct answer to a question: in AI Overviews, featured snippets, People Also Ask and voice results." },
      { question: "Is AEO different from SEO?", answer: "AEO builds on SEO. SEO gets your page ranked; AEO makes a specific passage on that page the answer that gets quoted. You need both." },
      { question: "How quickly does AEO work?", answer: "Answer-first rewrites on pages that already rank can win snippets within weeks. New pages take longer because they must rank first." },
      { question: "How do I check if my site is AEO-ready?", answer: "Run a free Geolix audit at geolix.adszoo.in. It scores content extractability, structured data and other signals answer engines use." },
    ],
  },
  {
    slug: slugFor("aeo", "chennai"),
    discipline: "aeo",
    market: "chennai",
    metaTitle: "AEO Services in Chennai | Answer Engine Optimisation Agency — Adszoo",
    metaDescription:
      "AEO services in Chennai: get your business quoted in Google AI Overviews, featured snippets and voice answers for local and industry questions. Chromepet-based team. Free Geolix AI audit.",
    keywords: ["AEO services in Chennai", "answer engine optimization Chennai", "AI Overviews Chennai", "AEO agency India", "voice search optimization Chennai"],
    eyebrow: "AEO · Chennai",
    h1: "AEO services in Chennai:",
    h1Accent: "be the answer Google and AI quote",
    answer:
      "Adszoo provides answer engine optimisation (AEO) in Chennai. We restructure your service, product and FAQ pages so Google AI Overviews, featured snippets and voice assistants quote your business when Chennai customers ask questions like 'best X in Velachery' or 'how much does Y cost in Chennai'.",
    why: {
      title: "Why Chennai businesses should start now",
      text: "Very few Chennai businesses have answer-first pages or FAQ schema yet. That makes AEO one of the fastest ways to jump ahead of bigger competitors in local and industry searches.",
    },
    offer: [
      { title: "Local question mapping", text: "What Chennai customers ask before they call: costs, timings, areas, comparisons." },
      { title: "Cost & area answers", text: "Clear 'cost in Chennai' and 'near [area]' answers that AI Overviews pick up." },
      { title: "Tamil-English FAQs", text: "Bilingual answers where your customers search in Tamil or mixed language." },
      { title: "Schema on every key page", text: "LocalBusiness, Service, FAQ and Breadcrumb markup, validated." },
      { title: "Google Business Profile Q&A", text: "Answer the questions people ask on Maps, consistently with your site." },
      { title: "Monthly answer report", text: "Which questions you now own in snippets and AI Overviews." },
    ],
    marketBlock: {
      title: "Already working for Chennai businesses",
      intro: "Our own site ranks for AEO and GEO searches in Chennai, and so do our clients.",
      items: [
        { title: "Adszoo", text: "Our SEO/AEO/GEO page appears for 'AEO services in Chennai' and 'GEO services in Chennai' searches." },
        { title: "Srinivasan Chess Academy", text: "Answer-first program pages and FAQ schema, ranking across most Chennai localities." },
        { title: "Supreme Aluminium", text: "An answer-first 'quick facts' block that Google and AI can quote." },
      ],
    },
    faqs: [
      { question: "Who provides AEO services in Chennai?", answer: "Adszoo, based in Chromepet, Chennai, provides answer engine optimisation: answer-first content, FAQ and entity schema, and AI Overview tracking for Chennai and Indian businesses." },
      { question: "Is AEO useful for a local Chennai business?", answer: "Yes. Local questions about cost, timings and areas are exactly what AI Overviews and voice assistants answer. Being the quoted business brings direct calls." },
      { question: "Do I need a new website for AEO?", answer: "Usually not. We rewrite and restructure key pages and add schema on your existing site." },
      { question: "How can I check my AEO readiness for free?", answer: "Run a free Geolix audit at geolix.adszoo.in, then book a call and we'll explain the results." },
    ],
  },
  {
    slug: slugFor("aeo", "intl"),
    discipline: "aeo",
    market: "intl",
    metaTitle: "AEO Agency for the US, UK, UAE & Australia | Answer Engine Optimisation — Adszoo",
    metaDescription:
      "Answer Engine Optimisation for brands in the USA, UK, UAE and Australia: win AI Overviews, featured snippets and voice answers with answer-first content and schema. Free Geolix AI-visibility audit.",
    keywords: ["AEO agency USA", "answer engine optimization UK", "AEO services Dubai", "AEO agency Australia", "AI Overviews optimization agency"],
    eyebrow: "AEO · US · UK · UAE · Australia",
    h1: "Answer engine optimisation",
    h1Accent: "for the US, UK, UAE & Australia",
    answer:
      "Adszoo helps brands in the United States, United Kingdom, UAE and Australia become the quoted answer in Google AI Overviews, featured snippets and voice assistants. We research the questions your market asks, rewrite pages answer-first, add schema, and report which answers you own in each country.",
    why: {
      title: "Answers differ by market",
      text: "AI Overviews and snippets vary by country, spelling and local sources. We optimise and track each market separately instead of assuming one answer fits all.",
    },
    offer: [
      { title: "Country-level question research", text: "US, UK, UAE and AU question sets from People Also Ask, forums and sales data." },
      { title: "Answer-first content", text: "Direct, sourced answers in the right spelling and tone for each market." },
      { title: "Schema & entities", text: "Organization, Product/Service, FAQ and author markup, validated." },
      { title: "Voice & assistant answers", text: "Short, speakable answers for Siri, Alexa and Google Assistant." },
      { title: "White-label AEO", text: "Delivered under your agency brand if you're reselling." },
      { title: "Per-country reporting", text: "Snippets and AI Overviews owned in each market, monthly." },
    ],
    marketBlock: { title: "How we approach each market", intro: "Same method, local answers.", items: INTL_COUNTRIES("AEO") },
    faqs: [
      { question: "Can you optimise for AI Overviews in the US and UK?", answer: "Yes. We track and optimise AI Overviews and featured snippets separately for Google US, UK, UAE and Australia, because answers and sources differ by country." },
      { question: "Is AEO worth it for B2B?", answer: "Very. B2B buyers ask detailed questions before shortlisting vendors, and being the cited answer puts you on the shortlist." },
      { question: "Do you work in our timezone?", answer: "We work from India (IST) and schedule calls in your overlapping hours, with async updates in between." },
      { question: "How do we start?", answer: "Run a free Geolix audit at geolix.adszoo.in, then book a call. We'll share a market-by-market AEO plan." },
    ],
  },
  // ============================ GEO ============================
  {
    slug: slugFor("geo", "main"),
    discipline: "geo",
    market: "main",
    metaTitle: "GEO Services: Get Recommended by ChatGPT, Gemini & Perplexity | Adszoo",
    metaDescription:
      "Generative Engine Optimisation (GEO): make your brand easy for ChatGPT, Gemini, Claude and Perplexity to understand, trust and recommend. AI-crawler access, entity work, citations. Free Geolix audit.",
    keywords: ["GEO services", "GEO SEO services", "generative engine optimization", "GEO agency", "rank in ChatGPT", "AI search optimization", "LLM visibility"],
    eyebrow: "GEO · Generative Engine Optimisation",
    h1: "Get recommended",
    h1Accent: "by ChatGPT, Gemini & Perplexity",
    answer:
      "GEO (generative engine optimisation) makes your brand easy for AI assistants such as ChatGPT, Gemini, Claude and Perplexity to find, understand, trust and recommend. Adszoo checks AI-crawler access, fixes entity and fact consistency, structures content for extraction, builds third-party citations and measures your share of AI answers.",
    why: {
      title: "Why GEO is different from SEO",
      text: "AI assistants don't show ten links. They name a few brands. They pick sources they can crawl, verify across the web and quote cleanly. GEO works on exactly those signals.",
    },
    offer: [
      { title: "AI-crawler access", text: "robots.txt and server rules for GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot and Google-Extended, plus llms.txt." },
      { title: "Entity & fact consistency", text: "One clear description of who you are, the same on your site, Google, LinkedIn and directories." },
      { title: "Extractable content", text: "Self-contained passages, tables and definitions that survive being quoted out of context." },
      { title: "Evidence & E-E-A-T", text: "Named authors, dated figures, linked sources and real case studies." },
      { title: "Citations & mentions", text: "Directories, associations, reviews, Reddit and press that AI uses to corroborate you." },
      { title: "AI share-of-voice tracking", text: "We test the prompts your buyers use and report how often you're mentioned." },
    ],
    marketBlock: {
      title: "Built on our own GEO tool",
      intro: "Geolix audits how AI assistants read and cite your site, with a live 0–100 score across ten pillars.",
      items: [
        { title: "Crawlability & AI bot access", text: "Whether each AI crawler can actually fetch your pages." },
        { title: "Structured data & extractability", text: "Whether AI can tell who you are and lift clean answers." },
        { title: "Entity authority & citations", text: "Whether the wider web corroborates your claims." },
      ],
    },
    faqs: [
      { question: "What is GEO?", answer: "GEO (generative engine optimisation) is the practice of making a brand easy for generative AI systems like ChatGPT, Gemini, Claude and Perplexity to understand, trust and cite or recommend in their answers." },
      { question: "How do I get my business recommended by ChatGPT?", answer: "Let AI crawlers access your site, keep your business facts identical everywhere, publish clear answer-first and comparison content, add structured data, and earn mentions and reviews on trusted third-party sites." },
      { question: "Can you measure GEO results?", answer: "Yes. We track AI share of voice by running your buyers' prompts against AI assistants and recording mentions, alongside crawler access and citation growth. Geolix gives a baseline score." },
      { question: "Is GEO only for big brands?", answer: "No. Niche and local businesses often win AI recommendations faster because fewer competitors have done the groundwork." },
    ],
  },
  {
    slug: slugFor("geo", "chennai"),
    discipline: "geo",
    market: "chennai",
    metaTitle: "GEO Services in Chennai | GEO SEO Company for AI Search — Adszoo",
    metaDescription:
      "GEO SEO services in Chennai: get your business recommended by ChatGPT, Gemini and Perplexity when people ask for the best in Chennai. AI-crawler access, entity fixes, citations. Free Geolix audit.",
    keywords: ["GEO services in Chennai", "GEO SEO company in Chennai", "GEO SEO services in Chennai", "generative engine optimization Chennai", "GEO agency India", "AI search optimization Chennai", "rank in ChatGPT Chennai"],
    eyebrow: "GEO · Chennai",
    h1: "GEO services in Chennai:",
    h1Accent: "get recommended by AI",
    answer:
      "Adszoo offers generative engine optimisation (GEO) in Chennai. When someone asks ChatGPT, Gemini or Perplexity for 'the best [service] in Chennai', we make sure AI can find, verify and recommend your business. We cover crawler access, consistent business facts, citable content, reviews and local mentions.",
    why: {
      title: "Chennai customers already ask AI",
      text: "People ask AI assistants for the best clinic in Adyar, a reliable builder near Tambaram or billing software for a hardware shop. Most Chennai businesses are invisible to these answers, which is a wide-open opportunity.",
    },
    offer: [
      { title: "Free Geolix audit", text: "A 0–100 AI-visibility score for your site, explained on a call." },
      { title: "Chennai entity cleanup", text: "Name, address, phone and services identical across Google, Justdial, IndiaMART, LinkedIn and your site." },
      { title: "Local citations & reviews", text: "Trusted Chennai directories, associations and a steady review flow (NFC tap cards)." },
      { title: "Answer-ready pages", text: "'Best X in [area]' and cost explainers AI can quote." },
      { title: "AI-crawler setup", text: "robots.txt, llms.txt and fast server-rendered pages for AI bots." },
      { title: "Prompt tracking", text: "We test Chennai-specific prompts monthly and report mentions." },
    ],
    marketBlock: {
      title: "Chennai proof",
      intro: "Our own page appears for 'GEO services in Chennai' searches, and we apply the same playbook to clients.",
      items: [
        { title: "Adszoo", text: "Visible for 'GEO services in Chennai' and 'AEO services in Chennai' searches." },
        { title: "KVM Agencies", text: "FAQ, Service and Speakable schema on a bilingual construction-materials site." },
        { title: "Hitech Insulation", text: "Organization, LocalBusiness and FAQ schema built for AI citation." },
      ],
    },
    faqs: [
      { question: "What is GEO SEO, and is it different from normal SEO?", answer: "GEO SEO (generative engine optimisation) is the AI-search side of SEO. Normal SEO ranks your pages in Google's links; GEO makes ChatGPT, Gemini, Perplexity and Google AI Overviews mention and recommend your business. Adszoo does both together, because AI assistants rely on the same crawlable, trustworthy pages." },
      { question: "Who offers GEO services in Chennai?", answer: "Adszoo, a digital marketing and software company in Chromepet, Chennai, offers generative engine optimisation, backed by its own AI-visibility audit tool, Geolix." },
      { question: "How do I know if ChatGPT recommends my business?", answer: "Ask it the questions your customers ask, or run a free Geolix audit at geolix.adszoo.in for a structured score. We also track prompts monthly for clients." },
      { question: "How long does GEO take?", answer: "Crawler and entity fixes take days. Niche questions can change within weeks; competitive 'best in Chennai' answers take months of mentions and reviews." },
      { question: "Can I visit your office?", answer: "Yes: 43, Ramachandra Road, Nehru Nagar, Chromepet, Chennai 600044. WhatsApp +91 81900 69737 first." },
    ],
  },
  {
    slug: slugFor("geo", "intl"),
    discipline: "geo",
    market: "intl",
    metaTitle: "GEO Agency for the US, UK, UAE & Australia | Generative Engine Optimisation — Adszoo",
    metaDescription:
      "Generative Engine Optimisation for brands in the USA, UK, UAE and Australia: be recommended by ChatGPT, Gemini, Claude and Perplexity. AI-crawler access, entities, citations, share-of-voice tracking.",
    keywords: ["GEO agency USA", "generative engine optimization UK", "GEO services Dubai", "GEO agency Australia", "AI visibility agency", "LLM SEO agency"],
    eyebrow: "GEO · US · UK · UAE · Australia",
    h1: "Generative engine optimisation",
    h1Accent: "for the US, UK, UAE & Australia",
    answer:
      "Adszoo helps brands in the United States, United Kingdom, UAE and Australia get recommended inside ChatGPT, Gemini, Claude and Perplexity. We audit AI-crawler access with our own tool, Geolix, fix entity consistency, publish citable content, build trusted mentions and track AI share of voice per market.",
    why: {
      title: "AI answers are market-specific",
      text: "Ask an assistant for 'the best [service] in London' and then 'in Dubai', and you'll get different sources and brands. We build and measure GEO per country.",
    },
    offer: [
      { title: "Geolix baseline audit", text: "A live 0–100 score across ten pillars, including AI-bot access, structured data and share of voice." },
      { title: "AI-crawler & llms.txt", text: "Correct access for OAI-SearchBot, GPTBot, ClaudeBot, PerplexityBot and Google-Extended." },
      { title: "Entity graph work", text: "Consistent facts, Wikidata where appropriate, and sameAs links across profiles." },
      { title: "Citable content", text: "Definitions, comparisons and data pages AI assistants like to cite." },
      { title: "Market-specific mentions", text: "Directories, publications and communities that matter in each country." },
      { title: "White-label GEO", text: "Deliver GEO to your clients under your agency brand." },
    ],
    marketBlock: { title: "GEO in each market", intro: "Country-by-country prompts, sources and reporting.", items: INTL_COUNTRIES("GEO") },
    faqs: [
      { question: "Can you get our brand recommended by ChatGPT in the US or UK?", answer: "We can't control AI outputs, but we systematically improve the signals they rely on (crawler access, entity consistency, citable content and third-party mentions) and track your share of answers per market." },
      { question: "What tool do you use to measure GEO?", answer: "Our own tool, Geolix (geolix.adszoo.in), scores AI visibility across ten pillars, alongside manual prompt tracking." },
      { question: "Do you offer GEO for agencies?", answer: "Yes, white-label GEO audits and implementation for agencies in the US, UK, UAE and Australia." },
      { question: "How is GEO priced?", answer: "Monthly retainers in USD after a free Geolix audit and scoping call." },
    ],
  },
];

export function getSearchPage(slug: string) {
  return searchPages.find((p) => p.slug === slug);
}
