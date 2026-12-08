"use client";

import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/cart-context";

export default function CartPage() {
  const { items, totalPrice, removeItem, setQty, isHydrated } = useCart();
  const totalQty = items.reduce((sum, i) => sum + i.qty, 0);
  const delivery = totalQty >= 2 ? 0 : 200;
  const grandTotal = totalPrice + delivery;

  if (!isHydrated) return null;

  if (items.length === 0) {
    return (
      <main className="flex flex-col items-center justify-center min-h-[60vh] gap-6 px-6 text-center">
        <ShoppingBag size={48} strokeWidth={1} className="text-[var(--color-text-secondary)]" />
        <div>
          <h1
            className="mb-2 font-light text-[var(--color-text-primary)]"
            style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", fontFamily: "var(--font-cormorant), Georgia, serif" }}
          >
            Your bag is empty
          </h1>
          <p className="text-[13.5px] text-[var(--color-text-secondary)]">
            Add items to get started.
          </p>
        </div>
        <Link
          href="/collections"
          className="inline-block border border-[var(--color-text-primary)] text-[var(--color-text-primary)] text-[11.5px] font-semibold uppercase tracking-[0.18em] px-8 py-3.5 hover:bg-[var(--color-text-primary)] hover:text-white transition-colors duration-200"
        >
          Browse Collection
        </Link>
      </main>
    );
  }

  return (
    <main>
      <div
        className="mx-auto px-[var(--content-padding)] pt-10 pb-20"
        style={{ maxWidth: "var(--content-max-width)" }}
      >
        <h1
          className="mb-10 font-light text-[var(--color-text-primary)]"
          style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", fontFamily: "var(--font-cormorant), Georgia, serif" }}
        >
          Your Bag
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12">
          {/* Item list */}
          <div>
            <div className="hidden md:grid grid-cols-[auto_1fr_auto_auto] gap-6 pb-3 border-b border-[var(--color-border-subtle)] text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-secondary)]">
              <span className="w-20" />
              <span>Product</span>
              <span className="text-center">Qty</span>
              <span className="text-right">Total</span>
            </div>

            <ul className="divide-y divide-[var(--color-border-subtle)]">
              {items.map((item) => (
                <li key={`${item.id}-${item.size}`} className="grid grid-cols-[80px_1fr] md:grid-cols-[auto_1fr_auto_auto] gap-4 md:gap-6 py-6 items-center">
                  {/* Image */}
                  <div className="relative w-20 overflow-hidden bg-[var(--color-surface-muted)]" style={{ aspectRatio: "4/5" }}>
                    <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover object-top" />
                  </div>

                  {/* Info */}
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium text-[var(--color-text-primary)] leading-snug mb-1">{item.name}</p>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--color-text-secondary)] mb-1">Size: {item.size}</p>
                    <p className="text-[13px] text-[var(--color-text-primary)]">Rs. {item.price.toLocaleString()} each</p>
                    {/* Mobile remove */}
                    <button onClick={() => removeItem(item.id, item.size)} className="mt-2 text-[11px] uppercase tracking-[0.12em] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] underline underline-offset-2 md:hidden">
                      Remove
                    </button>
                  </div>

                  {/* Qty */}
                  <div className="flex items-center border border-[var(--color-border-subtle)]">
                    <button onClick={() => setQty(item.id, item.size, item.qty - 1)} aria-label="Decrease" className="px-3 py-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">
                      <Minus size={12} />
                    </button>
                    <span className="px-3 text-[13px] font-medium min-w-[32px] text-center">{item.qty}</span>
                    <button onClick={() => setQty(item.id, item.size, item.qty + 1)} aria-label="Increase" className="px-3 py-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">
                      <Plus size={12} />
                    </button>
                  </div>

                  {/* Total + remove */}
                  <div className="flex flex-col items-end gap-2">
                    <span className="text-[13px] font-semibold text-[var(--color-text-primary)]">
                      Rs. {(item.price * item.qty).toLocaleString()}
                    </span>
                    <button onClick={() => removeItem(item.id, item.size)} aria-label={`Remove ${item.name}`} className="hidden md:flex text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
                      <X size={15} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Order summary */}
          <div>
            <div className="border border-[var(--color-border-subtle)] p-6">
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-primary)] mb-6">
                Order Summary
              </h2>

              <div className="flex justify-between mb-3 text-[13px]">
                <span className="text-[var(--color-text-secondary)]">Subtotal</span>
                <span className="font-medium text-[var(--color-text-primary)]">Rs. {totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between mb-6 text-[13px]">
                <span className="text-[var(--color-text-secondary)]">Delivery</span>
                <span className="text-[var(--color-text-secondary)]">
                  {delivery === 0 ? "Free" : `Rs. ${delivery}`}
                </span>
              </div>

              <div className="border-t border-[var(--color-border-subtle)] pt-4 mb-6 flex justify-between">
                <span className="text-[13px] font-semibold uppercase tracking-[0.12em]">Total</span>
                <span className="text-[15px] font-semibold">
                  Rs. {grandTotal.toLocaleString()}
                </span>
              </div>

              <Link
                href="/checkout"
                className="block w-full text-center bg-[var(--color-text-primary)] text-white text-[11.5px] font-semibold uppercase tracking-[0.18em] py-4 hover:opacity-80 transition-opacity duration-150 mb-3"
              >
                Proceed to Checkout
              </Link>
              <Link
                href="/collections"
                className="block w-full text-center border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] text-[11.5px] uppercase tracking-[0.18em] py-3.5 hover:border-[var(--color-text-primary)] hover:text-[var(--color-text-primary)] transition-colors duration-150"
              >
                Continue Shopping
              </Link>

              <p className="mt-5 text-[11px] text-[var(--color-text-secondary)] text-center leading-relaxed">
                Buy 2 suits for free delivery
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
