import Image from "next/image";
import Link from "next/link";

export function BestsellersSection() {
  return (
    <section
      aria-labelledby="bestsellers-heading"
      className="bg-[var(--color-surface-muted)]"
    >
      <div className="text-center pt-16 pb-8 px-[var(--content-padding)]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-secondary)] mb-3">
          Customer Favourites
        </p>
        <h2
          id="bestsellers-heading"
          className="font-light text-[var(--color-text-primary)]"
          style={{
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            fontFamily: "var(--font-cormorant), Georgia, serif",
            lineHeight: 1.1,
          }}
        >
          Bestsellers
        </h2>
      </div>

      <div className="relative w-full aspect-[4/3] md:aspect-[21/9] overflow-hidden">
        <Image
          src="/images/Original-images/description-page-main-images/blue-suit-description-page-main-image.png"
          alt="Model in royal blue embroidered co-ord — Copperz bestsellers"
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "50% 15%" }}
        />
        <div className="absolute inset-0 bg-black/15 flex items-end justify-center pb-10">
          <Link
            href="/collections/kurtis"
            className="inline-block bg-white text-[var(--color-text-primary)] text-[11.5px] font-medium uppercase tracking-[0.18em] px-8 py-3 hover:bg-[var(--color-text-primary)] hover:text-white transition-colors duration-200"
          >
            Shop Bestsellers
          </Link>
        </div>
      </div>
    </section>
  );
}
