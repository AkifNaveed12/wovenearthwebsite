"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import type { NavigationItem } from "@/types/navigation";

type MegaMenuProps = {
  item: NavigationItem;
  isOpen: boolean;
};

export function MegaMenu({ item, isOpen }: MegaMenuProps) {
  const hasGroups = !!(item.groups && item.groups.length > 0);
  const hasImageCards = !!(item.imageCards && item.imageCards.length > 0);
  if (!hasGroups && !hasImageCards) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="region"
          aria-label={`${item.label} menu`}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="mega-menu-panel absolute left-0 right-0 shadow-sm"
          style={{ top: "100%" }}
        >
          {/* ── Image-card variant (New Arrivals) ───────── */}
          {hasImageCards && (
            <div
              className="mx-auto px-[var(--content-padding)] py-8"
              style={{ maxWidth: "var(--content-max-width)" }}
            >
              <ul
                role="list"
                className="grid grid-cols-5 gap-0.5"
              >
                {item.imageCards!.map((card) => (
                  <li key={card.href}>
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
                          sizes="(max-width: 1440px) 20vw, 288px"
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          style={{ objectPosition: card.focal ?? "50% 15%" }}
                        />
                      </div>
                      {/* Label */}
                      <p className="mt-2.5 text-center text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors duration-150">
                        {card.label}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* ── Text-column variant (Kurtis, 2-Piece Suits) ── */}
          {hasGroups && (
            <div
              className="mx-auto flex items-stretch gap-16 px-[var(--content-padding)]"
              style={{ maxWidth: "var(--content-max-width)" }}
            >
              {/* Link columns */}
              <div className="flex gap-14 py-10">
                {item.groups!.map((group) => (
                  <div key={group.heading}>
                    <p className="mb-4 text-[11px] font-semibold uppercase tracking-widest text-[var(--color-text-secondary)]">
                      {group.heading}
                    </p>
                    <ul className="flex flex-col gap-2.5" role="list">
                      {group.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            className="text-[13.5px] text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors duration-150"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Editorial image — flush right, full panel height */}
              {item.featuredImage && (
                <div className="ml-auto hidden lg:block relative w-52 flex-shrink-0 overflow-hidden">
                  <Image
                    src={item.featuredImage}
                    alt={item.featuredImageAlt ?? `${item.label} editorial`}
                    fill
                    sizes="208px"
                    className="object-cover object-top"
                  />
                </div>
              )}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
