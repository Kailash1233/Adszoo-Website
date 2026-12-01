"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import type { Country } from "react-phone-number-input";
import flags from "react-phone-number-input/flags";
import "react-phone-number-input/style.css";
import { CONTACT, waLink } from "@/lib/site";
import {
  CHALLENGES,
  Currency,
  LEGACY_INTEREST,
  MONTHLY_BUDGET,
  NFC_QUANTITY,
  ONE_TIME_SERVICES,
  PRODUCT_INSIGHT,
  PRODUCTS,
  PROJECT_BUDGET,
  SERVICES,
} from "@/lib/lead-form-config";

type Need = "service" | "product";

interface Props {
  kind?: Need;
  defaultInterest?: string;
  title?: string;
  subtitle?: string;
  /** kept for backwards compatibility; the form is always responsive */
  compact?: boolean;
}

const field =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-[15px] outline-none transition focus:border-[#ff6321] focus:ring-2 focus:ring-[#ff6321]/20";
const lbl = "mb-1.5 block text-sm font-medium text-gray-800";
const chip = (on: boolean) =>
  `cursor-pointer rounded-full border px-3.5 py-2 text-sm transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#ff6321]/40 ${
    on ? "border-[#ff6321] bg-[#fff6ed] font-semibold text-black" : "border-gray-200 text-gray-700 hover:border-gray-400"
  }`;

function normalise(interest?: string) {
  if (!interest) return "";
  return LEGACY_INTEREST[interest] ?? interest;
}

export default function EnquiryForm({ kind, defaultInterest, title, subtitle }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const initialInterest = normalise(defaultInterest);
  const initialNeed: Need = (PRODUCTS as readonly string[]).includes(initialInterest)
    ? "product"
    : (SERVICES as readonly string[]).includes(initialInterest)
    ? "service"
    : kind ?? "service";

  const [need, setNeed] = useState<Need>(initialNeed);
  const [interest, setInterest] = useState(initialInterest);
  const [challenge, setChallenge] = useState("");
  const [budget, setBudget] = useState("");
  const [quantity, setQuantity] = useState("");
  const [phone, setPhone] = useState<string | undefined>();
  const [country, setCountry] = useState<Country | undefined>("IN");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const currency: Currency = country === "IN" || !country ? "INR" : "USD";
  const isNfc = interest === "NFC Google Review Card";
  const challenges = need === "service" ? CHALLENGES[interest] ?? [] : [];
  const insight =
    need === "service"
      ? challenges.find((c) => c.label === challenge)?.insight
      : PRODUCT_INSIGHT[interest];
  const budgetOptions = useMemo(() => {
    if (need === "product") return isNfc ? [] : PROJECT_BUDGET[currency];
    return ONE_TIME_SERVICES.has(interest) ? PROJECT_BUDGET[currency] : MONTHLY_BUDGET[currency];
  }, [need, isNfc, currency, interest]);
  const budgetLabel =
    need === "product"
      ? "Expected investment (one-time) *"
      : ONE_TIME_SERVICES.has(interest)
      ? "Project budget *"
      : "Monthly marketing budget *";

  function pickNeed(n: Need) {
    setNeed(n);
    setInterest("");
    setChallenge("");
    setBudget("");
    setQuantity("");
  }

  const cta =
    need === "product"
      ? isNfc
        ? "Get my NFC card quote"
        : "Book my free demo"
      : interest.startsWith("AEO")
      ? "Get my free AI-visibility audit"
      : "Get my free growth plan";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    if (!phone || !isValidPhoneNumber(phone)) {
      setError("Please enter a valid phone number (choose your country first).");
      return;
    }
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: fd.get("name"),
      email: fd.get("email"),
      phone,
      country,
      website: fd.get("website"),
      company: fd.get("company"),
      kind: need,
      interest,
      challenge: need === "service" ? challenge : undefined,
      budget: budgetOptions.length ? `${budget}${budget === "Not sure yet" ? ` (${currency})` : ""}` : undefined,
      quantity: isNfc ? quantity : undefined,
      logo: isNfc ? (fd.get("logo") ? "Yes, print our logo" : "No") : undefined,
      message: fd.get("message"),
      hp: fd.get("hp"),
      page: pathname,
    };
    try {
      const res = await fetch("/api/product-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        try {
          (window as any).gtag?.("event", "generate_lead", { interest, lead_type: need, budget, page_path: pathname });
        } catch {}
        router.push(`/thank-you?interest=${encodeURIComponent(interest)}`);
        return;
      }
      setError(data.error || "Something went wrong. Please WhatsApp or call us instead.");
    } catch {
      setError("Network error. Please WhatsApp or call us instead.");
    }
    setLoading(false);
  }

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8" id="enquire">
      <h2 className="text-2xl font-bold tracking-tight">{title || "Tell us what you need"}</h2>
      <p className="mt-1 text-sm text-gray-600">
        {subtitle || "About a minute. We reply within a few working hours, usually on WhatsApp."}
      </p>

      <form onSubmit={onSubmit} className="mt-6 space-y-5" aria-label="Enquiry form">
        <input type="text" name="hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

        {/* Step 1: what they need (easy first question) */}
        <fieldset>
          <legend className={lbl}>I&apos;m looking for *</legend>
          <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-gray-100 p-1">
            {(["service", "product"] as Need[]).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => pickNeed(n)}
                aria-pressed={need === n}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  need === n ? "bg-white text-black shadow-sm" : "text-gray-600 hover:text-black"
                }`}
              >
                {n === "service" ? "A service" : "A product"}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="ef-interest" className={lbl}>{need === "service" ? "Which service? *" : "Which product? *"}</label>
          <select
            id="ef-interest"
            name="interest"
            required
            value={interest}
            onChange={(e) => {
              setInterest(e.target.value);
              setChallenge("");
              setBudget("");
              setQuantity("");
            }}
            className={field}
          >
            <option value="" disabled>{need === "service" ? "Select a service" : "Select a product"}</option>
            {(need === "service" ? SERVICES : PRODUCTS).map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>

        {/* Step 2: context that changes with the choice */}
        {need === "service" && challenges.length > 0 && (
          <fieldset>
            <legend className={lbl}>Main business challenge *</legend>
            <div className="flex flex-wrap gap-2">
              {challenges.map((c) => (
                <label key={c.label} className={chip(challenge === c.label)}>
                  <input type="radio" name="challenge" value={c.label} required checked={challenge === c.label} onChange={() => setChallenge(c.label)} className="sr-only" />
                  {c.label}
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {insight && (
          <p className="rounded-2xl border border-[#ffedd5] bg-[#fff6ed] px-4 py-3 text-sm text-gray-800" aria-live="polite">
            <strong className="text-[#c2410c]">What we&apos;ll do: </strong>
            {insight}
          </p>
        )}

        {interest && budgetOptions.length > 0 && (
          <fieldset>
            <legend className={lbl}>
              {budgetLabel} <span className="font-normal text-gray-500">({currency === "INR" ? "₹ INR" : "$ USD"})</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {budgetOptions.map((b) => (
                <label key={b} className={chip(budget === b)}>
                  <input type="radio" name="budget" value={b} required checked={budget === b} onChange={() => setBudget(b)} className="sr-only" />
                  {b}
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {isNfc && (
          <fieldset>
            <legend className={lbl}>How many cards? *</legend>
            <div className="flex flex-wrap gap-2">
              {NFC_QUANTITY.map((q) => (
                <label key={q} className={chip(quantity === q)}>
                  <input type="radio" name="quantity" value={q} required checked={quantity === q} onChange={() => setQuantity(q)} className="sr-only" />
                  {q}
                </label>
              ))}
            </div>
            <label className="mt-3 flex items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" name="logo" className="h-4 w-4 accent-[#ff6321]" /> Print our logo on the cards (bulk orders)
            </label>
          </fieldset>
        )}

        {/* Step 3: contact details */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="ef-name" className={lbl}>Your name *</label>
            <input id="ef-name" name="name" required minLength={2} autoComplete="name" placeholder="Full name" className={field} />
          </div>
          <div>
            <label htmlFor="ef-company" className={lbl}>Business name *</label>
            <input id="ef-company" name="company" required autoComplete="organization" placeholder="Company / shop / clinic" className={field} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="ef-phone" className={lbl}>Phone / WhatsApp *</label>
            <PhoneInput
              id="ef-phone"
              international
              flags={flags}
              countryCallingCodeEditable={false}
              defaultCountry="IN"
              value={phone}
              onChange={setPhone}
              onCountryChange={(c) => {
                setCountry(c);
                setBudget("");
              }}
              className="adz-phone"
              numberInputProps={{ className: field, required: true, autoComplete: "tel", name: "phone" }}
            />
          </div>
          <div>
            <label htmlFor="ef-email" className={lbl}>Email *</label>
            <input id="ef-email" name="email" type="email" required autoComplete="email" placeholder="you@business.com" className={field} />
          </div>
          <div>
            <label htmlFor="ef-website" className={lbl}>
              Website <span className="font-normal text-gray-500">(optional)</span>
            </label>
            <input id="ef-website" name="website" inputMode="url" autoComplete="url" placeholder="yourbusiness.com" className={field} />
          </div>
        </div>

        <div>
          <label htmlFor="ef-message" className={lbl}>
            Leave a message <span className="font-normal text-gray-500">(optional)</span>
          </label>
          <textarea id="ef-message" name="message" rows={3} maxLength={1000} placeholder="Anything we should know: timelines, branches, what you've tried…" className={field} />
        </div>

        {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-[#ff6321] px-6 py-4 text-base font-semibold text-black transition hover:bg-[#ff7a45] disabled:opacity-60"
        >
          {loading ? "Sending…" : cta}
        </button>

        <div className="flex flex-col gap-2 text-sm sm:flex-row">
          <a
            href={waLink(`Hi Adszoo, I'm interested in ${interest || "your services"}.`, need === "product" ? CONTACT.productWhatsApp : CONTACT.generalWhatsApp)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-full border border-[#25D366] px-4 py-2.5 text-center font-semibold text-[#128C7E] hover:bg-[#25D366]/10"
          >
            Rather chat? WhatsApp us
          </a>
          <a href={need === "product" ? CONTACT.productPhoneHref : CONTACT.phoneHref} className="flex-1 rounded-full border border-gray-300 px-4 py-2.5 text-center font-semibold hover:bg-gray-50">
            Call {need === "product" ? CONTACT.productPhone : CONTACT.phone}
          </a>
        </div>
        <p className="text-center text-xs text-gray-500">No spam, no sharing. One quick call or WhatsApp to understand your needs.</p>
      </form>
    </div>
  );
}
