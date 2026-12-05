"use client";
import dynamic from "next/dynamic";

// ssr: false lives here (Client Component) — Server Components cannot use it
export const HeroSlideshow = dynamic(
  () =>
    import("./hero-slideshow").then((m) => ({ default: m.HeroSlideshow })),
  {
    ssr: false,
    loading: () => (
      <div className="aspect-[3/4] md:aspect-[16/8] bg-[var(--color-surface-muted)]" />
    ),
  }
);
