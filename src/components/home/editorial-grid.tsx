"use client";

import Image from "next/image";
import Link from "next/link";

const PORTRAIT_COLS = [
  {
    src: "/images/campaigns/pexels-fahadputhawala-33335070.jpg",
    alt: "Model in dark kurti at heritage archway",
    label: "Kurtis",
    href: "/collections/kurtis",
    focal: "50% 10%",
  },
  {
    src: "/images/campaigns/pexels-divyam-arora-260498068-31310996.jpg",
    alt: "Model in floral kurti against saffron wall",
    label: "Printed",
    href: "/collections/printed",
    focal: "60% 15%",
  },
  {
    src: "/images/campaigns/pexels-montage-art-media-3910955-6705270.jpg",
    alt: "Model in embroidered white kurti in garden",
    label: "Embroidered",
    href: "/collections/embroidered",
    focal: "50% 10%",
  },
];

export function EditorialGrid() {
  return (
    <section aria-label="Editorial collection grid">
      {/* Row 1: 3 portrait columns */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-0.5">
        {PORTRAIT_COLS.map((col) => (
          <Link
            key={col.href}
            href={col.href}
            className="group relative block aspect-[2/3] overflow-hidden bg-[var(--color-surface-muted)]"
          >
            <Image
              src={col.src}
              alt={col.alt}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              style={{ objectPosition: col.focal }}
            />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white drop-shadow-sm">
                {col.label}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Row 2: single full-width editorial image */}
      <div className="relative w-full aspect-[4/3] md:aspect-[21/8] overflow-hidden">
        <Image
          src="/images/campaigns/pexels-dhanno-20777205.jpg"
          alt="Two models in embroidered suits — Wovenearth editorial"
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "50% 15%" }}
        />
        <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
          <div className="text-center px-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/80 mb-3">
              New Season
            </p>
            <h2
              className="text-white font-light"
              style={{
                fontSize: "clamp(2rem, 5vw, 4.5rem)",
                fontFamily: "var(--font-cormorant), Georgia, serif",
                lineHeight: 1.1,
              }}
            >
              The Art of Dressing Well
            </h2>
          </div>
        </div>
      </div>

      {/* Row 3: image | video | image (1:2:1) — all three panels same height */}
      <div
        className="flex gap-0.5"
        style={{ height: "clamp(480px, 80vh, 860px)" }}
      >
        {/* Left image */}
        <div className="hidden md:block relative flex-1 overflow-hidden">
          <Image
            src="/images/campaigns/pexels-khezez-23490256.jpg"
            alt="Model in grey embroidered suit"
            fill
            sizes="25vw"
            className="object-cover"
            style={{ objectPosition: "50% 15%" }}
          />
        </div>

        {/* Center video — object-cover fills the cell, no bars */}
        <div className="relative flex-[2] overflow-hidden">
          <video
            src="/hero-inspired-reel/middle-reel.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Right image */}
        <div className="hidden md:block relative flex-1 overflow-hidden">
          <Image
            src="/images/campaigns/nav-two-piece-suit.jpg"
            alt="Wovenearth 2-piece suits editorial"
            fill
            sizes="25vw"
            className="object-cover"
            style={{ objectPosition: "50% 15%" }}
          />
        </div>
      </div>
    </section>
  );
}
