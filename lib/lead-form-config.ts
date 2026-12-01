// One source of truth for every enquiry form on the site.
// Services → monthly budget + a challenge list tailored to the chosen service,
// each challenge answered instantly with a short "here's what we'd do" insight.
// Products → one-time investment (Unizo / Smart Queue / PropertyGenie) or
// quantity (NFC cards, which cost hundreds, not thousands).

export const SERVICES = [
  "Website development",
  "E-commerce website",
  "SEO (rank on Google)",
  "AEO / GEO (get recommended by AI)",
  "Google Maps & local SEO",
  "Social media marketing",
  "Google / Meta ads",
  "Custom software or mobile app",
  "Not sure yet: need advice",
] as const;

export const PRODUCTS = [
  "Unizo — Billing & Inventory Software",
  "Smart Queue — Restaurant Queue System",
  "NFC Google Review Card",
  "PropertyGenie — Real Estate Listing Software",
] as const;

/** Older interest labels used around the site, mapped onto the unified lists. */
export const LEGACY_INTEREST: Record<string, string> = {
  "Conversion-Focused Website Development": "Website development",
  "Custom Software / Web App Development": "Custom software or mobile app",
  "Mobile App Development": "Custom software or mobile app",
  "SEO / AEO / GEO": "SEO (rank on Google)",
  "SEO & Lead Generation for Manufacturers": "SEO (rank on Google)",
  "Social Media Marketing (Organic + Ads)": "Social media marketing",
  "Google Ads / Meta Ads": "Google / Meta ads",
  "Get Recommended by AI (ChatGPT, Gemini, Perplexity)": "AEO / GEO (get recommended by AI)",
};

type Challenge = { label: string; insight: string };

export const CHALLENGES: Record<string, Challenge[]> = {
  "Website development": [
    { label: "Website looks outdated", insight: "A fresh, fast design with clear calls-to-action usually lifts enquiries within weeks. We'll show you 2–3 relevant examples on the call." },
    { label: "Visitors don't enquire", insight: "This is usually messaging and trust, not traffic. We'll review your top pages and point out the exact leaks." },
    { label: "No website yet", insight: "We'll plan a lean site that can launch quickly and start ranking, then grow it." },
    { label: "Slow or broken on mobile", insight: "Most local buyers are on phones. We'll check your speed and mobile layout before the call." },
  ],
  "E-commerce website": [
    { label: "Need an online store", insight: "We'll recommend Shopify or custom based on your catalogue size, and plan payments, shipping and WhatsApp ordering." },
    { label: "Store gets visits but few orders", insight: "We'll check product pages, checkout steps and trust signals, which is where most carts are lost." },
    { label: "Products don't show on Google", insight: "Product SEO and a Merchant Center feed usually fix this. We'll audit your top categories." },
  ],
  "SEO (rank on Google)": [
    { label: "Not on page 1 of Google", insight: "We'll pull your current rankings and show which pages can realistically reach page 1 first." },
    { label: "Competitors outrank us", insight: "We'll compare your site with the top 3 competitors and list the gaps we'd close first." },
    { label: "Traffic but no leads", insight: "That usually means the wrong keywords or weak calls-to-action. We'll map keywords to buyer intent." },
    { label: "Rankings dropped recently", insight: "We'll check indexing, technical errors and recent Google updates before we speak." },
  ],
  "AEO / GEO (get recommended by AI)": [
    { label: "ChatGPT / Gemini don't mention us", insight: "We'll run a free Geolix AI-visibility audit on your site and share the score on the call." },
    { label: "Competitors appear in AI answers", insight: "We'll test the prompts your buyers use and show which sources AI is citing instead of you." },
    { label: "Don't know where we stand", insight: "A free Geolix audit gives you a 0–100 AI-visibility score in about a minute. We'll walk you through it." },
  ],
  "Google Maps & local SEO": [
    { label: "Not in the Google Maps top 3", insight: "We'll audit your Business Profile against the top 3 in your area and list the quick wins." },
    { label: "Too few or old reviews", insight: "A review system (and NFC tap cards) usually builds steady 5-star reviews. We'll suggest a plan." },
    { label: "Wrong details on Google", insight: "We'll fix NAP consistency across Google, directories and your site, which also helps AI answers." },
  ],
  "Social media marketing": [
    { label: "Posting but no enquiries", insight: "We'll review your content mix and show how to add proof, offers and WhatsApp CTAs." },
    { label: "No time to create content", insight: "We plan, shoot and post reels and posts monthly, so you just approve." },
    { label: "Ads not converting", insight: "We'll check targeting, creative and landing page. Small fixes often halve the cost per lead." },
  ],
  "Google / Meta ads": [
    { label: "Cost per lead is too high", insight: "We'll audit search terms, targeting and landing pages; wasted spend is usually visible in a day." },
    { label: "Leads are low quality", insight: "Better qualifying questions and keyword negatives fix this. We'll show you how." },
    { label: "Never run ads before", insight: "We'll suggest a small test budget and the one campaign most likely to work first." },
  ],
  "Custom software or mobile app": [
    { label: "Too much manual Excel / WhatsApp work", insight: "We'll map your workflow and show what can be automated in the first version." },
    { label: "Need a custom app or portal", insight: "We'll scope an MVP with a fixed quote and timeline after a short discovery call." },
    { label: "Current software doesn't fit", insight: "We'll compare customising a ready product (like Unizo) vs building new, honestly." },
  ],
  "Not sure yet: need advice": [
    { label: "Not getting enough enquiries", insight: "We'll look at your website, Google presence and ads, then suggest the one channel to fix first." },
    { label: "Don't know where to start", insight: "A free 20-minute call is enough to give you a clear, prioritised plan." },
  ],
};

export type Currency = "INR" | "USD";

export const MONTHLY_BUDGET: Record<Currency, string[]> = {
  INR: ["Below ₹15,000 / month", "₹15,000 – ₹30,000 / month", "₹30,000 – ₹75,000 / month", "₹75,000 – ₹1.5 lakh / month", "Above ₹1.5 lakh / month", "Not sure yet"],
  USD: ["Below $500 / month", "$500 – $1,500 / month", "$1,500 – $3,000 / month", "$3,000 – $7,500 / month", "Above $7,500 / month", "Not sure yet"],
};

export const PROJECT_BUDGET: Record<Currency, string[]> = {
  INR: ["Below ₹25,000", "₹25,000 – ₹50,000", "₹50,000 – ₹1 lakh", "₹1 – 3 lakh", "Above ₹3 lakh", "Not sure yet"],
  USD: ["Below $500", "$500 – $1,500", "$1,500 – $5,000", "$5,000 – $15,000", "Above $15,000", "Not sure yet"],
};

/** One-time builds (websites, software) use a project budget, not monthly. */
export const ONE_TIME_SERVICES = new Set<string>(["Website development", "E-commerce website", "Custom software or mobile app"]);

export const NFC_QUANTITY = ["1 – 5 cards", "6 – 20 cards", "21 – 100 cards", "100+ cards (bulk)"];

export const PRODUCT_INSIGHT: Record<string, string> = {
  "Unizo — Billing & Inventory Software": "We'll set up a live demo with sample data from a shop like yours: billing, stock, credit and GST reports.",
  "Smart Queue — Restaurant Queue System": "We'll demo the QR waitlist, TV token display and manager dashboard configured with your table layout.",
  "NFC Google Review Card": "Share your business name or Google Maps link and we'll send a quote (and a logo preview for bulk orders).",
  "PropertyGenie — Real Estate Listing Software": "You can start free. We'll show you how to create your first listing page in under a minute.",
};
