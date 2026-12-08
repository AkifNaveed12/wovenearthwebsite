"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { siteConfig } from "@/config/site";

type MethodKey = keyof typeof siteConfig.paymentAccounts;

const METHODS: { key: MethodKey; label: string; color: string }[] = [
  { key: "easypaisa",  label: "Easypaisa",    color: "#00A551" },
  { key: "jazzcash",   label: "JazzCash",     color: "#CC0000" },
  { key: "sadapay",    label: "SadaPay",      color: "#6B46C1" },
  { key: "nayapay",    label: "NayaPay",      color: "#FF6B00" },
  { key: "bank",       label: "Bank Account", color: "#1A1A1A" },
];

export default function CheckoutPage() {
  const { items, totalPrice, clearCart, isHydrated } = useCart();
  const [selected, setSelected] = useState<MethodKey | null>(null);
  const [error, setError] = useState("");

  const totalQty = items.reduce((sum, i) => sum + i.qty, 0);
  const delivery = totalQty >= 2 ? 0 : 200;
  const grandTotal = totalPrice + delivery;

  function buildWhatsAppMessage() {
    const lines = [
      "Hello! I'd like to place an order 🛍️",
      "",
      "*Order Details:*",
      ...items.map(
        (i) => `• ${i.name} (Size: ${i.size}) × ${i.qty} — Rs. ${(i.price * i.qty).toLocaleString()}`
      ),
      "",
      delivery > 0 ? `Delivery: Rs. ${delivery}` : "Delivery: Free",
      `*Total: Rs. ${grandTotal.toLocaleString()}*`,
      "",
      selected
        ? `💳 Payment method: ${siteConfig.paymentAccounts[selected].label}`
        : "",
      "",
      "I'll send the payment screenshot shortly. Please confirm my order!",
    ];
    return encodeURIComponent(lines.filter(Boolean).join("\n"));
  }

  function handleWhatsApp() {
    if (!selected) {
      setError("Please select a payment method before continuing.");
      return;
    }
    if (items.length === 0) return;
    setError("");
    const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${buildWhatsAppMessage()}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  if (!isHydrated) return null;

  if (items.length === 0) {
    return (
      <main className="flex flex-col items-center justify-center min-h-[60vh] gap-6 px-6 text-center">
        <p className="text-[14px] text-[var(--color-text-secondary)]">Your cart is empty.</p>
        <Link href="/collections" className="inline-block border border-[var(--color-text-primary)] text-[var(--color-text-primary)] text-[11.5px] font-semibold uppercase tracking-[0.18em] px-8 py-3.5 hover:bg-[var(--color-text-primary)] hover:text-white transition-colors duration-200">
          Browse Collection
        </Link>
      </main>
    );
  }

  const account = selected ? siteConfig.paymentAccounts[selected] : null;

  return (
    <main>
      <div className="mx-auto px-[var(--content-padding)] pt-10 pb-20" style={{ maxWidth: "880px" }}>
        <h1
          className="mb-8 font-light text-[var(--color-text-primary)]"
          style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", fontFamily: "var(--font-cormorant), Georgia, serif" }}
        >
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">

          {/* LEFT: Payment */}
          <div>
            {/* Instruction */}
            <div className="mb-7 p-5 bg-[var(--color-surface-muted)] border border-[var(--color-border-subtle)]">
              <p className="text-[13.5px] leading-relaxed text-[var(--color-text-primary)]">
                Use one of the following payment methods to proceed the payment, then click{" "}
                <strong>Continue on WhatsApp</strong> to send your order details and payment confirmation.
              </p>
            </div>

            {/* Payment method options */}
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-secondary)] mb-4">
              Select Payment Method
            </h2>

            <div className="flex flex-col gap-2.5 mb-6">
              {METHODS.map((m) => {
                const isSelected = selected === m.key;
                const info = siteConfig.paymentAccounts[m.key];
                return (
                  <div key={m.key}>
                    <button
                      onClick={() => { setSelected(m.key); setError(""); }}
                      className="w-full flex items-center gap-4 p-4 border transition-colors duration-150 text-left"
                      style={{
                        borderColor: isSelected ? "var(--color-text-primary)" : "var(--color-border-subtle)",
                        background: isSelected ? "var(--color-surface-muted)" : "transparent",
                      }}
                    >
                      {/* Radio dot */}
                      <span
                        className="flex-none w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors"
                        style={{ borderColor: isSelected ? "var(--color-text-primary)" : "#ccc" }}
                      >
                        {isSelected && (
                          <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-text-primary)]" />
                        )}
                      </span>

                      {/* Label */}
                      <span
                        className="text-[13px] font-semibold"
                        style={{ color: m.color }}
                      >
                        {m.label}
                      </span>
                    </button>

                    {/* Account detail shown when selected */}
                    {isSelected && account && (
                      <div className="border border-t-0 border-[var(--color-text-primary)] bg-[var(--color-surface-muted)] px-5 py-4">
                        {"number" in account && (
                          <div>
                            <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-secondary)] mb-1">
                              Account Number
                            </p>
                            <p className="text-[15px] font-semibold tracking-wider text-[var(--color-text-primary)]">
                              {account.number}
                            </p>
                          </div>
                        )}
                        {"details" in account && (
                          <p className="text-[13px] leading-relaxed text-[var(--color-text-primary)]">
                            {account.details}
                          </p>
                        )}
                        <p className="mt-3 text-[11.5px] text-[var(--color-text-secondary)] leading-relaxed">
                          Please send exactly <strong>Rs. {grandTotal.toLocaleString()}</strong> and include your name as the reference.
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {error && (
              <p className="mb-4 text-[12px] text-red-600">{error}</p>
            )}

            {/* WhatsApp CTA */}
            <button
              onClick={handleWhatsApp}
              className="w-full flex items-center justify-center gap-3 py-4 text-white font-semibold text-[13px] uppercase tracking-[0.14em] transition-opacity duration-150 hover:opacity-90"
              style={{ background: "#25D366" }}
            >
              <MessageCircle size={20} />
              Continue on WhatsApp
            </button>

            <p className="mt-4 text-[11.5px] text-[var(--color-text-secondary)] text-center leading-relaxed">
              Clicking the button opens WhatsApp with your order details pre-filled.
              Send the message, then share your payment screenshot in the same chat.
            </p>
          </div>

          {/* RIGHT: Order summary */}
          <div>
            <div className="border border-[var(--color-border-subtle)] p-5">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-secondary)] mb-5">
                Order Summary
              </h2>

              <ul className="flex flex-col gap-4 mb-5">
                {items.map((item) => (
                  <li key={`${item.id}-${item.size}`} className="flex gap-3 items-start">
                    <div className="relative w-14 flex-none overflow-hidden bg-[var(--color-surface-muted)]" style={{ aspectRatio: "4/5" }}>
                      <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover object-top" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[12px] font-medium leading-snug text-[var(--color-text-primary)]">{item.name}</p>
                      <p className="text-[11px] text-[var(--color-text-secondary)]">Size: {item.size} · Qty: {item.qty}</p>
                    </div>
                    <span className="text-[12px] font-medium text-[var(--color-text-primary)] flex-none">
                      Rs. {(item.price * item.qty).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-[var(--color-border-subtle)] pt-4 flex flex-col gap-2">
                <div className="flex justify-between text-[12.5px]">
                  <span className="text-[var(--color-text-secondary)]">Subtotal</span>
                  <span>Rs. {totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[12.5px]">
                  <span className="text-[var(--color-text-secondary)]">Delivery</span>
                  <span>{delivery === 0 ? "Free" : `Rs. ${delivery}`}</span>
                </div>
                <div className="flex justify-between text-[14px] font-semibold mt-2 pt-2 border-t border-[var(--color-border-subtle)]">
                  <span>Total</span>
                  <span>Rs. {grandTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* How it works */}
              <div className="mt-6 pt-5 border-t border-[var(--color-border-subtle)]">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-secondary)] mb-3">
                  How it works
                </p>
                {[
                  "Select a payment method",
                  "Transfer the exact amount",
                  "Click Continue on WhatsApp",
                  "Send the message + payment screenshot",
                  "We'll confirm & dispatch your order",
                ].map((step, i) => (
                  <div key={i} className="flex items-start gap-2.5 mb-2">
                    <span className="flex-none w-4 h-4 rounded-full bg-[var(--color-surface-muted)] border border-[var(--color-border-subtle)] text-[9px] font-bold text-[var(--color-text-secondary)] flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <p className="text-[11.5px] text-[var(--color-text-secondary)] leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
