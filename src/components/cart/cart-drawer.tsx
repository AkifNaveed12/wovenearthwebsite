"use client";

import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "@/context/cart-context";

export function CartDrawer() {
  const { items, totalPrice, isOpen, closeCart, removeItem, setQty } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/40 z-40"
            aria-hidden
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: [0.25, 0, 0.35, 1] }}
            className="fixed right-0 top-0 h-full w-full max-w-[400px] bg-[var(--color-background)] z-50 flex flex-col shadow-2xl"
            role="dialog"
            aria-label="Shopping cart"
            aria-modal="true"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--color-border-subtle)]">
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-primary)]">
                Your Bag {items.length > 0 && `(${items.reduce((s, i) => s + i.qty, 0)})`}
              </h2>
              <button
                onClick={closeCart}
                aria-label="Close cart"
                className="p-1 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-5 px-8 text-center">
                  <ShoppingBag size={36} strokeWidth={1} className="text-[var(--color-text-secondary)]" />
                  <div>
                    <p className="text-[14px] font-medium text-[var(--color-text-primary)] mb-1">
                      Your bag is empty
                    </p>
                    <p className="text-[12.5px] text-[var(--color-text-secondary)]">
                      Add items to get started.
                    </p>
                  </div>
                  <button
                    onClick={closeCart}
                    className="text-[11px] font-medium uppercase tracking-[0.18em] border border-[var(--color-text-primary)] px-6 py-2.5 hover:bg-[var(--color-text-primary)] hover:text-white transition-colors duration-150"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[var(--color-border-subtle)]">
                  {items.map((item) => (
                    <li key={`${item.id}-${item.size}`} className="flex gap-4 p-5">
                      {/* Image */}
                      <div className="relative w-20 flex-none overflow-hidden bg-[var(--color-surface-muted)]" style={{ aspectRatio: "4/5" }}>
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover object-top"
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-medium text-[var(--color-text-primary)] leading-snug mb-1">
                          {item.name}
                        </p>
                        <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--color-text-secondary)] mb-3">
                          Size: {item.size}
                        </p>

                        {/* Qty + remove */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border border-[var(--color-border-subtle)]">
                            <button
                              onClick={() => setQty(item.id, item.size, item.qty - 1)}
                              aria-label="Decrease quantity"
                              className="px-2.5 py-1.5 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="px-3 text-[13px] font-medium text-[var(--color-text-primary)]">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => setQty(item.id, item.size, item.qty + 1)}
                              aria-label="Increase quantity"
                              className="px-2.5 py-1.5 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-[13px] font-medium text-[var(--color-text-primary)]">
                              Rs. {(item.price * item.qty).toLocaleString()}
                            </span>
                            <button
                              onClick={() => removeItem(item.id, item.size)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[var(--color-border-subtle)] p-6">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[12px] uppercase tracking-[0.18em] text-[var(--color-text-secondary)]">
                    Subtotal
                  </span>
                  <span className="text-[15px] font-semibold text-[var(--color-text-primary)]">
                    Rs. {totalPrice.toLocaleString()}
                  </span>
                </div>
                <div className="flex flex-col gap-2.5">
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="block w-full text-center bg-[var(--color-text-primary)] text-white text-[11.5px] font-semibold uppercase tracking-[0.18em] py-3.5 hover:opacity-80 transition-opacity duration-150"
                  >
                    Checkout
                  </Link>
                  <Link
                    href="/cart"
                    onClick={closeCart}
                    className="block w-full text-center border border-[var(--color-text-primary)] text-[var(--color-text-primary)] text-[11.5px] font-semibold uppercase tracking-[0.18em] py-3.5 hover:bg-[var(--color-surface-muted)] transition-colors duration-150"
                  >
                    View Cart
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
