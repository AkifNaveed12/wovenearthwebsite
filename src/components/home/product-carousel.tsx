"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { products, type Product } from "@/data/products";

const SPRING = {
  type: "spring" as const,
  stiffness: 350,
  damping: 35,
  mass: 0.8,
};

function ProductCard({
  product,
  isActive,
}: {
  product: Product;
  isActive: boolean;
}) {
  const [wished, setWished] = useState(false);
  return (
    <article>
      <div className="relative group">
        <div
          className="relative overflow-hidden bg-[var(--color-surface-muted)]"
          style={{ aspectRatio: "4/5", borderRadius: "5px" }}
        >
          <Image
            src={product.image}
            alt={product.alt}
            fill
            sizes="(max-width: 640px) 72vw, 30vw"
            className={`object-cover object-top transition-transform duration-500 ease-out${
              isActive ? " group-hover:scale-[1.03]" : ""
            }`}
          />
        </div>
        {isActive && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setWished((w) => !w);
            }}
            aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
            className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white/90 rounded-full hover:bg-white transition-colors duration-150 shadow-sm"
          >
            <Heart
              size={15}
              strokeWidth={1.5}
              fill={wished ? "var(--color-accent)" : "none"}
              stroke={wished ? "var(--color-accent)" : "currentColor"}
            />
          </button>
        )}
      </div>
      {/* Text always takes space — hidden on non-active so stage height stays stable */}
      <div
        className="mt-3"
        style={{
          opacity: isActive ? 1 : 0,
          transition: "opacity 300ms",
          pointerEvents: isActive ? "auto" : "none",
        }}
        aria-hidden={!isActive}
      >
        <p className="text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-text-secondary)] mb-1">
          {product.fabric}
        </p>
        <Link
          href={product.href}
          tabIndex={isActive ? 0 : -1}
          className="text-[13px] font-medium text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors duration-150 leading-snug block"
        >
          {product.name}
        </Link>
        <p className="mt-1 text-[13px] text-[var(--color-text-primary)]">
          PKR {product.price.toLocaleString("en-PK")}
        </p>
      </div>
    </article>
  );
}

export function ProductCarousel() {
  const [active, setActive] = useState(0);
  // Responsive config: step (px per slot) + rotation (deg per slot).
  // Defaults match desktop — updated after mount to avoid SSR mismatch.
  const [cfg, setCfg] = useState({ step: 288, rot: -40 });
  const wheelLocked = useRef(false);
  const touchStartX = useRef<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setCfg(
        w < 768
          ? { step: Math.round(w * 0.6), rot: -20 }
          : { step: Math.round(w * 0.24), rot: -40 }
      );
    };
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  const advance = useCallback((dir: 1 | -1) => {
    setActive((prev) => Math.max(0, Math.min(products.length - 1, prev + dir)));
  }, []);

  const goTo = useCallback((i: number) => {
    setActive(Math.max(0, Math.min(products.length - 1, i)));
  }, []);

  // Wheel: one card per gesture, locked for 650ms after each advance
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const handler = (e: WheelEvent) => {
      const primary =
        Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(primary) < 20) return;
      e.preventDefault();
      if (wheelLocked.current) return;
      wheelLocked.current = true;
      advance(primary > 0 ? 1 : -1);
      setTimeout(() => {
        wheelLocked.current = false;
      }, 650);
    };
    el.addEventListener("wheel", handler, { passive: false });
    return () => el.removeEventListener("wheel", handler);
  }, [advance]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) advance(dx < 0 ? 1 : -1);
    touchStartX.current = null;
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="carousel-heading"
      className="bg-[var(--color-background)] py-16 select-none"
    >
      {/* Heading row */}
      <div
        className="mx-auto px-[var(--content-padding)] mb-10 flex items-baseline justify-between"
        style={{ maxWidth: "var(--content-max-width)" }}
      >
        <h2
          id="carousel-heading"
          className="font-light text-[var(--color-text-primary)]"
          style={{
            fontSize: "clamp(1.75rem, 3vw, 2.75rem)",
            fontFamily: "var(--font-cormorant), Georgia, serif",
          }}
        >
          Our Products
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => advance(-1)}
            disabled={active === 0}
            aria-label="Previous product"
            className="w-9 h-9 flex items-center justify-center border border-[var(--color-border-subtle)] hover:border-[var(--color-text-primary)] transition-colors duration-150 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => advance(1)}
            disabled={active === products.length - 1}
            aria-label="Next product"
            className="w-9 h-9 flex items-center justify-center border border-[var(--color-border-subtle)] hover:border-[var(--color-text-primary)] transition-colors duration-150 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* 3D coverflow stage.
          Outer div provides overflow clipping.
          Inner div carries the perspective so motion.divs are direct
          children of the perspective context — rotateY picks up depth. */}
      <div style={{ overflow: "hidden" }}>
        <div
          style={{
            perspective: "1200px",
            perspectiveOrigin: "50% 25%",
            position: "relative",
            height: "clamp(430px, 68vh, 500px)",
          }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {products.map((p, i) => {
            const offset = i - active;
            const abs = Math.abs(offset);
            return (
              <motion.div
                key={p.id}
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "center",
                  // only non-active cards are clickable to advance to them
                  pointerEvents: abs === 0 ? "none" : "auto",
                  cursor: abs > 0 ? "pointer" : "default",
                }}
                animate={{
                  x: offset * cfg.step,
                  rotateY: offset * cfg.rot,
                  scale: Math.max(0.65, 1 - abs * 0.11),
                  opacity: abs > 2 ? 0 : Math.max(0, 1 - abs * 0.3),
                  zIndex: 10 - abs,
                }}
                transition={SPRING}
                onClick={abs > 0 ? () => goTo(i) : undefined}
              >
                {/* Inner div re-enables pointer events on the active card's children */}
                <div
                  style={{
                    width: "min(72vw, 300px)",
                    pointerEvents: "auto",
                    flexShrink: 0,
                  }}
                >
                  <ProductCard product={p} isActive={i === active} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Dot pagination */}
      <div className="flex justify-center gap-2 mt-8">
        {products.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to product ${i + 1}`}
            aria-current={i === active ? "true" : undefined}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === active ? "20px" : "6px",
              height: "6px",
              backgroundColor:
                i === active
                  ? "var(--color-text-primary)"
                  : "var(--color-border-subtle)",
            }}
          />
        ))}
      </div>
    </section>
  );
}
