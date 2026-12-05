"use client";

import Image from "next/image";
import Link from "next/link";

const BASE = "/images/Original-images/5_look_original_product_images_set";

const PORTRAIT_COLS = [
  {
    src: `${BASE}/01_black_magenta/01_hero_editorial.jpg`,
    alt: "Black khaddar suit with hot pink embroidery — Copperz",
    label: "Kurtis",
    href: "/collections/kurtis",
    focal: "50% 30%",
  },
  {
    src: `${BASE}/04_maroon_cream/01_hero_editorial.jpg`,
    alt: "Maroon suit with gold embroidery — Copperz",
    label: "Embroidered",
    href: "/collections/embroidered",
    focal: "50% 30%",
  },
  {
    src: `${BASE}/05_deep_brown_dupatta/01_hero_editorial.jpg`,
    alt: "Deep brown 3-piece suit with gold embroidery and dupatta — Copperz",
    label: "3-Piece Sets",
    href: "/collections/three-piece",
    focal: "50% 30%",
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
          src="/images/hero/Impressionist Bouquet and Cobalt Embroidered Dress (1).png"
          alt="Impressionist bouquet with cobalt embroidered dress — Wovenearth"
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "50% 30%" }}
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

      {/* Row 3: 2 portrait editorial panels */}
      <div className="grid grid-cols-2 gap-0.5" style={{ height: "clamp(480px, 60vh, 720px)" }}>
        <div className="relative overflow-hidden">
          <Image
            src={`${BASE}/02_sage_red/01_hero_editorial.jpg`}
            alt="Sage green suit with red embroidery — Copperz"
            fill
            sizes="50vw"
            className="object-cover"
            style={{ objectPosition: "50% 30%" }}
          />
        </div>
        <div className="relative overflow-hidden">
          <Image
            src={`${BASE}/03_royal_blue_red/01_hero_editorial.jpg`}
            alt="Royal blue suit with red embroidery — Copperz"
            fill
            sizes="50vw"
            className="object-cover"
            style={{ objectPosition: "50% 30%" }}
          />
        </div>
      </div>
    </section>
  );
}
