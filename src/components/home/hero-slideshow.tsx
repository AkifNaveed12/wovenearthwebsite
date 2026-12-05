"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useCallback, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  {
    src: "/images/hero/hero-placeholder.jpg",
    alt: "Model in Wovenearth eastern wear — new collection",
    focal: "40% center",
    eyebrow: "THE NEW COLLECTION",
    heading: "Everyday elegance,\nthoughtfully made.",
    sub: "Explore contemporary kurtis and two-piece suits designed for effortless style.",
    cta: { label: "Explore Collection", href: "/collections" },
  },
  {
    src: "/images/campaigns/pexels-khezez-23490256.jpg",
    alt: "Model in grey embroidered suit with sheer dupatta",
    focal: "50% 20%",
    eyebrow: "FESTIVE EDIT",
    heading: "Occasion wear,\nredefined.",
    sub: "Curated 2-piece suits crafted for every celebration.",
    cta: { label: "Shop 2-Piece Suits", href: "/collections/two-piece-suits" },
  },
  {
    src: "/images/campaigns/pexels-dhanno-20777205.jpg",
    alt: "Two models in embroidered suits — Wovenearth editorial",
    focal: "50% 15%",
    eyebrow: "ARTISAN CRAFT",
    heading: "Hand-embroidered,\nheart-crafted.",
    sub: "Every stitch tells a story of tradition and modern elegance.",
    cta: { label: "Discover Kurtis", href: "/collections/kurtis" },
  },
  {
    src: "/images/hero/Cobalt%20Embroidered%20Tunic%20Amidst%20Painted%20Blooms.png",
    alt: "Cobalt embroidered tunic with painted bloom detail — Wovenearth",
    focal: "50% center",
    eyebrow: "THE NEW EDIT",
    heading: "Cobalt blooms,\nworn with intent.",
    sub: "Bold colour meets delicate embroidery in our latest kurti edit.",
    cta: { label: "Shop New Arrivals", href: "/collections/new-arrivals" },
  },
  {
    src: "/images/hero/Impressionist%20Bouquet%20and%20Cobalt%20Embroidered%20Dress%20(1).png",
    alt: "Impressionist bouquet and cobalt embroidered dress — Wovenearth",
    focal: "50% center",
    eyebrow: "SIGNATURE DETAILS",
    heading: "Every thread,\na statement.",
    sub: "Intricate embroidery on lightweight cotton — crafted for the everyday occasion.",
    cta: { label: "Explore Collection", href: "/collections" },
  },
];

const INTERVAL = 6000;
const EASE: [number, number, number, number] = [0.25, 0, 0.35, 1];

// useSyncExternalStore: SSR returns false, client subscribes to OS setting changes
const mqSubscribe = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const mqSnap = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const mqServerSnap = () => false;

export function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const shouldReduce = useSyncExternalStore(mqSubscribe, mqSnap, mqServerSnap);

  const advance = useCallback(
    (dir: 1 | -1) =>
      setActive((i) => (i + dir + SLIDES.length) % SLIDES.length),
    []
  );

  useEffect(() => {
    const id = setInterval(() => advance(1), INTERVAL);
    return () => clearInterval(id);
  }, [advance]);

  return (
    <section aria-label="Featured collection slideshow" className="relative overflow-hidden">
      {/* Slides track */}
      <div
        className="flex"
        style={{
          transform: `translateX(-${active * 100}%)`,
          transition: shouldReduce
            ? "none"
            : `transform 700ms cubic-bezier(${EASE.join(",")})`,
        }}
      >
        {SLIDES.map((slide, i) => (
          <div
            key={i}
            className="relative flex-none w-full aspect-[3/4] md:aspect-[16/8]"
            aria-hidden={i !== active}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: slide.focal }}
            />
            {/* gradient left-to-right so text is readable */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />

            <div className="absolute inset-0 flex items-center">
              <div
                className="mx-auto w-full px-[var(--content-padding)]"
                style={{ maxWidth: "var(--content-max-width)" }}
              >
                <div className="max-w-[500px]">
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/85">
                    {slide.eyebrow}
                  </p>
                  <h1
                    className="mb-4 font-light leading-[1.1] tracking-tight text-white"
                    style={{
                      fontSize: "clamp(2rem, 4.5vw, 3.75rem)",
                      fontFamily: "var(--font-cormorant), Georgia, serif",
                    }}
                  >
                    {slide.heading.split("\n").map((line, j) => (
                      <span key={j} className="block">
                        {line}
                      </span>
                    ))}
                  </h1>
                  <p className="mb-7 text-[14px] leading-relaxed text-white/80 max-w-[380px]">
                    {slide.sub}
                  </p>
                  <Link
                    href={slide.cta.href}
                    className="inline-block border border-white text-white text-[11.5px] font-medium uppercase tracking-[0.18em] px-7 py-3 hover:bg-white hover:text-[var(--color-text-primary)] transition-colors duration-200"
                  >
                    {slide.cta.label}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Prev / Next */}
      <button
        onClick={() => advance(-1)}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/20 backdrop-blur-sm hover:bg-black/40 transition-colors duration-150 text-white"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={() => advance(1)}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/20 backdrop-blur-sm hover:bg-black/40 transition-colors duration-150 text-white"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`Go to slide ${i + 1}`}
            className="h-0.5 transition-all duration-300"
            style={{
              width: i === active ? "32px" : "12px",
              backgroundColor:
                i === active ? "white" : "rgba(255,255,255,0.45)",
            }}
          />
        ))}
      </div>
    </section>
  );
}
