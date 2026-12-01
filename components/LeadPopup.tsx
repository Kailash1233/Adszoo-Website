"use client";

import { useEffect, useState } from "react";
import EnquiryForm from "@/components/EnquiryForm";

const KEY = "adszoo_lead_popup_seen";
const DELAY_MS = 20000; // 20s: enough time to read before we ask
const SNOOZE_DAYS = 7;

/**
 * Homepage lead pop-up using the same unified EnquiryForm as every page.
 * Shows once after 20 seconds, then not again for 7 days for that visitor.
 */
export default function LeadPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const seen = Number(localStorage.getItem(KEY) || 0);
      if (seen && Date.now() - seen < SNOOZE_DAYS * 864e5) return;
    } catch {}
    const t = setTimeout(() => {
      setOpen(true);
      try {
        localStorage.setItem(KEY, String(Date.now()));
      } catch {}
    }, DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Get a free growth plan"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setOpen(false)}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-lg hover:bg-gray-200"
        >
          ×
        </button>
        <EnquiryForm
          kind="service"
          title="Want more enquiries this month?"
          subtitle="Answer a few quick questions and we'll send a free, practical plan on WhatsApp."
        />
      </div>
    </div>
  );
}
