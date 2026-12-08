"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "What is your delivery timeframe?",
    a: "Standard delivery takes 5–7 days. Within Lahore: 1–2 days.",
  },
  {
    q: "Can I return or exchange my order?",
    a: "Contact us on WhatsApp for exchange or replacement support.",
  },
  {
    q: "How do I track my order?",
    a: "Contact us on WhatsApp after purchase to receive your tracking ID.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-[var(--color-background)] border-t border-[var(--color-border-subtle)]"
    >
      <div
        className="mx-auto px-[var(--content-padding)] py-16"
        style={{ maxWidth: "var(--content-max-width)" }}
      >
        <div className="text-center mb-10">
          <h2
            id="faq-heading"
            className="font-light text-[var(--color-text-primary)]"
            style={{
              fontSize: "clamp(1.75rem, 3vw, 2.75rem)",
              fontFamily: "var(--font-cormorant), Georgia, serif",
            }}
          >
            Need Help?
          </h2>
          <p className="mt-2 text-[13.5px] text-[var(--color-text-secondary)]">
            Answers to our most common questions.
          </p>
        </div>

        <div className="max-w-[720px] mx-auto divide-y divide-[var(--color-border-subtle)]">
          {FAQS.map((faq, i) => (
            <div key={i}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="w-full flex items-center justify-between gap-6 py-4 text-left"
              >
                <span className="text-[14px] font-medium text-[var(--color-text-primary)]">
                  {faq.q}
                </span>
                {open === i ? (
                  <Minus
                    size={16}
                    strokeWidth={1.5}
                    className="flex-none text-[var(--color-text-secondary)]"
                  />
                ) : (
                  <Plus
                    size={16}
                    strokeWidth={1.5}
                    className="flex-none text-[var(--color-text-secondary)]"
                  />
                )}
              </button>
              {/* grid-template-rows trick animates to real content height with no JS measurement */}
              <div
                className="grid transition-[grid-template-rows] duration-300 ease-out"
                style={{ gridTemplateRows: open === i ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <p className="pb-5 text-[13.5px] leading-relaxed text-[var(--color-text-secondary)]">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
