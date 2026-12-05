"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { Variants } from "motion/react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";

/**
 * Hero section for the Copperz homepage.
 *
 * PROVISIONAL IMAGE: The current hero uses a local SVG placeholder.
 * Replace /images/hero/hero-placeholder.svg with the client-approved
 * campaign photograph before any public-facing presentation.
 *
 * Image requirements (pending client approval):
 *   - Women's kurti or two-piece suit, clearly visible
 *   - Editorial, natural lighting; neutral or intentional background
 *   - Minimum 1800px wide at 72dpi or higher
 *   - WebP format preferred
 *   - File: public/images/hero/hero-main.webp (then update src below)
 */

const HERO_IMAGE = {
  src: "/images/hero/hero-placeholder.jpg",
  alt: "Demo placeholder — a model wearing Copperz women's eastern wear (image pending client approval)",
  /** Adjust once real photography is supplied */
  position: "40% center",
} as const;

const EASE_OUT: [number, number, number, number] = [0.25, 0, 0.35, 1];

export function HeroSection() {
  const shouldReduce = useReducedMotion();

  const textVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduce ? 0 : 16 },
    visible: (delay: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay,
        duration: 0.45,
        ease: EASE_OUT,
      },
    }),
  };

  const imageVariants: Variants = {
    hidden: { opacity: 0, scale: shouldReduce ? 1 : 1.015 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  };

  const { eyebrow, heading, subheading, cta } = siteConfig.hero;
  const headingLines = heading.split("\n");

  return (
    <section aria-label="Hero — featured collection" className="hero-section">
      {/* ── Image ─────────────────────────────────────── */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={imageVariants}
        className="relative w-full"
        style={{ aspectRatio: "16/9.5" }}
      >
        <Image
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: HERO_IMAGE.position }}
        />

        {/* ── Text overlay — left-aligned, space for garment right ── */}
        <div className="absolute inset-0 flex items-end pb-14 md:items-center md:pb-0">
          <div
            className="mx-auto w-full px-[var(--content-padding)]"
            style={{ maxWidth: "var(--content-max-width)" }}
          >
            <div className="max-w-[460px]">
              {/* Eyebrow */}
              <motion.p
                custom={0.1}
                initial="hidden"
                animate="visible"
                variants={textVariants}
                className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-text-primary)] opacity-80"
              >
                {eyebrow}
              </motion.p>

              {/* Heading */}
              <motion.h1
                custom={0.22}
                initial="hidden"
                animate="visible"
                variants={textVariants}
                className="mb-4 font-bold leading-[1.08] tracking-tight text-[var(--color-text-primary)]"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
              >
                {headingLines.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </motion.h1>

              {/* Supporting text */}
              <motion.p
                custom={0.34}
                initial="hidden"
                animate="visible"
                variants={textVariants}
                className="mb-7 text-[14.5px] leading-relaxed text-[var(--color-text-secondary)] max-w-[380px]"
              >
                {subheading}
              </motion.p>

              {/* CTA */}
              <motion.div
                custom={0.44}
                initial="hidden"
                animate="visible"
                variants={textVariants}
              >
                <Button as="link" href={cta.href} variant="primary" size="md">
                  {cta.label}
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
