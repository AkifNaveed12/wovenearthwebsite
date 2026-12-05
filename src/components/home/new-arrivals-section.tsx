"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { newArrivalCards } from "@/data/new-arrivals";

/**
 * New In section — 5-column portrait image grid with category labels.
 * Matches the Khaadi "New In" section layout (see inspiration-new-in.png):
 *   - Tight gap between cards, images flush to content edges
 *   - Portrait aspect ratio ~3:4
 *   - Small uppercase tracking label centred below each image
 *   - Generous section whitespace above and below
 */
export function NewArrivalsSection() {
  return (
    <section
      aria-labelledby="new-in-heading"
      className="bg-[var(--color-background)]"
    >
      {/* ── Section header ──────────────────────────── */}
      <div
        className="mx-auto px-[var(--content-padding)] pt-14 pb-7 flex items-baseline justify-between"
        style={{ maxWidth: "var(--content-max-width)" }}
      >
        <h2
          id="new-in-heading"
          className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-primary)]"
        >
          New In
        </h2>
        <Link
          href="/new-arrivals"
          className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-150 border-b border-current pb-px"
        >
          View All
        </Link>
      </div>

      {/* ── 5-column portrait grid ───────────────────── */}
      {/*
        Matches Khaadi: images fill the full content width with a 2px gap.
        On tablet: 3 cols. On mobile: 2 cols with the 5th centred.
      */}
      <div
        className="mx-auto px-[var(--content-padding)] pb-16"
        style={{ maxWidth: "var(--content-max-width)" }}
      >
        <ul
          role="list"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-0.5"
        >
          {newArrivalCards.map((card, i) => (
            <motion.li
              key={card.href}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.07, ease: "easeOut" }}
            >
              <Link
                href={card.href}
                className="group block"
                aria-label={card.label}
              >
                {/* Portrait image */}
                <div className="relative aspect-[3/4] overflow-hidden bg-[var(--color-surface-muted)]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    style={{ objectPosition: card.focal ?? "50% 15%" }}
                  />
                </div>

                {/* Label */}
                <p className="mt-3 mb-1 text-center text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors duration-150">
                  {card.label}
                </p>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Thin separator */}
      <div
        className="mx-auto px-[var(--content-padding)]"
        style={{ maxWidth: "var(--content-max-width)" }}
      >
        <div className="border-t border-[var(--color-border-subtle)]" />
      </div>
    </section>
  );
}
