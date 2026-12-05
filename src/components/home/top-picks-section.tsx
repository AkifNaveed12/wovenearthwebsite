import Image from "next/image";
import Link from "next/link";

export function TopPicksSection() {
  return (
    <section
      aria-labelledby="top-picks-heading"
      className="bg-[var(--color-background)]"
    >
      <div className="text-center pt-16 pb-8 px-[var(--content-padding)]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-secondary)] mb-3">
          Curated for You
        </p>
        <h2
          id="top-picks-heading"
          className="font-light text-[var(--color-text-primary)]"
          style={{
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            fontFamily: "var(--font-cormorant), Georgia, serif",
            lineHeight: 1.1,
          }}
        >
          Top Picks for You
        </h2>
      </div>

      <div className="relative w-full aspect-[4/3] md:aspect-[21/9] overflow-hidden">
        <Image
          src="/images/Original-images/description-page-main-images/brown-suit-description-page-main-image.png"
          alt="Model in maroon embroidered suit in garden setting — Copperz top picks"
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "50% 15%" }}
        />
        <div className="absolute inset-0 bg-black/15 flex items-end justify-center pb-10">
          <Link
            href="/collections"
            className="inline-block bg-white text-[var(--color-text-primary)] text-[11.5px] font-medium uppercase tracking-[0.18em] px-8 py-3 hover:bg-[var(--color-text-primary)] hover:text-white transition-colors duration-200"
          >
            Shop All
          </Link>
        </div>
      </div>
    </section>
  );
}
