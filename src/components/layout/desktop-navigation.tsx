"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import Link from "next/link";
import { Search, User, Heart, ShoppingBag } from "lucide-react";
import { siteConfig } from "@/config/site";
import { navigationItems } from "@/config/navigation";
import { MegaMenu } from "./mega-menu";
import { IconButton } from "@/components/ui/icon-button";

type UtilPanel = "search" | "account" | "wishlist" | "bag";

const POPULAR_SEARCHES = [
  "Embroidered kurtis",
  "2-piece suits",
  "Cotton lawn",
  "Winter collection",
];

export function DesktopNavigation() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [openUtil, setOpenUtil] = useState<UtilPanel | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // close on click outside the utility area
  useEffect(() => {
    if (!openUtil) return;
    const handler = (e: MouseEvent) => {
      if (!(e.target as Element).closest("[data-util-area]"))
        setOpenUtil(null);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [openUtil]);

  // close on Escape
  useEffect(() => {
    if (!openUtil) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenUtil(null);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [openUtil]);

  // autofocus search input when panel opens
  useEffect(() => {
    if (openUtil === "search") searchInputRef.current?.focus();
  }, [openUtil]);

  const toggleUtil = (panel: UtilPanel) =>
    setOpenUtil((p) => (p === panel ? null : panel));

  const openMenu = useCallback((index: number) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpenIndex(index);
  }, []);

  const scheduleClose = useCallback(() => {
    closeTimerRef.current = setTimeout(() => setOpenIndex(null), 120);
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  }, []);

  const closeNow = useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpenIndex(null);
  }, []);

  return (
    /*
     * The nav has `position: relative` so mega-menu panels can be
     * positioned absolutely at top: 100% of the nav.
     * Full-viewport width is achieved via left: 50% + translateX(-50%)
     * with 100vw — this escapes the constrained content container.
     */
    <nav
      aria-label="Main navigation"
      className="relative hidden lg:flex h-[var(--header-height)] items-center"
    >
      {/* ── Brand wordmark ───────────────────────────── */}
      <div className="flex-shrink-0 mr-10">
        <Link
          href="/"
          aria-label={`${siteConfig.name} — home`}
          className="text-xl font-bold tracking-[0.18em] text-[var(--color-text-primary)] hover:opacity-80 transition-opacity duration-150"
        >
          {siteConfig.name}
          {/* PROVISIONAL: Replace with <Image> once official logo SVG is supplied */}
        </Link>
      </div>

      {/* ── Primary nav links ────────────────────────── */}
      <ul
        role="list"
        className="flex items-center gap-8 flex-1 justify-center"
      >
        {navigationItems.map((item, index) => {
          const hasMegaMenu =
            !!(item.groups && item.groups.length > 0) ||
            !!(item.imageCards && item.imageCards.length > 0);
          const isOpen = openIndex === index;

          return (
            <li
              key={item.href}
              className="relative"
              onMouseEnter={() => hasMegaMenu && openMenu(index)}
              onMouseLeave={hasMegaMenu ? scheduleClose : undefined}
            >
              <Link
                href={item.href}
                className="nav-link"
                aria-expanded={hasMegaMenu ? isOpen : undefined}
                aria-haspopup={hasMegaMenu ? "true" : undefined}
                onFocus={() => hasMegaMenu && openMenu(index)}
                onBlur={hasMegaMenu ? scheduleClose : undefined}
                onKeyDown={(e) => e.key === "Escape" && closeNow()}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* ── Utility icons ────────────────────────────── */}
      <div
        data-util-area
        className="flex items-center gap-1 flex-shrink-0 ml-10"
        aria-label="Utility actions"
      >
        <IconButton
          label="Search"
          aria-expanded={openUtil === "search"}
          onClick={() => toggleUtil("search")}
          className={openUtil === "search" ? "bg-[var(--color-surface-muted)]" : ""}
        >
          <Search size={18} strokeWidth={1.5} />
        </IconButton>
        <IconButton
          label="My account"
          aria-expanded={openUtil === "account"}
          onClick={() => toggleUtil("account")}
          className={openUtil === "account" ? "bg-[var(--color-surface-muted)]" : ""}
        >
          <User size={18} strokeWidth={1.5} />
        </IconButton>
        <IconButton
          label="Wishlist"
          aria-expanded={openUtil === "wishlist"}
          onClick={() => toggleUtil("wishlist")}
          className={openUtil === "wishlist" ? "bg-[var(--color-surface-muted)]" : ""}
        >
          <Heart size={18} strokeWidth={1.5} />
        </IconButton>
        <IconButton
          label="Shopping bag"
          aria-expanded={openUtil === "bag"}
          onClick={() => toggleUtil("bag")}
          className={openUtil === "bag" ? "bg-[var(--color-surface-muted)]" : ""}
        >
          <ShoppingBag size={18} strokeWidth={1.5} />
        </IconButton>
      </div>

      {/* ── Mega-menu panels ─────────────────────────── */}
      {/*
        Rendered inside the relative-positioned <nav>. Each panel wrapper
        uses: top 100% (flush below header), left 50% translateX(-50%)
        with 100vw so it spans the full viewport width regardless of the
        constrained content container. No conflicting Tailwind position
        utilities are mixed with these inline styles.
      */}
      {navigationItems.map((item, index) => {
        if (
          (!item.groups || item.groups.length === 0) &&
          (!item.imageCards || item.imageCards.length === 0)
        )
          return null;
        return (
          <div
            key={`mega-${item.href}`}
            style={{
              position: "absolute",
              top: "100%",
              left: "50%",
              transform: "translateX(-50%)",
              width: "100vw",
              zIndex: 40,
            }}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
          >
            <MegaMenu item={item} isOpen={openIndex === index} />
          </div>
        );
      })}

      {/* ── Utility panels ───────────────────────────── */}
      {openUtil && (
        <div
          data-util-area
          style={{
            position: "absolute",
            top: "100%",
            right: 0,
            zIndex: 50,
            width: openUtil === "search" ? "400px" : "260px",
          }}
          className="bg-[var(--color-background)] border border-[var(--color-border-subtle)] shadow-sm"
        >
          {/* ── Search panel ── */}
          {openUtil === "search" && (
            <div className="p-4">
              <div className="flex items-center gap-2.5 border border-[var(--color-border-subtle)] px-3 py-2.5">
                <Search
                  size={15}
                  strokeWidth={1.5}
                  className="flex-none text-[var(--color-text-secondary)]"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  placeholder="Search Wovenearth…"
                  className="flex-1 text-[13.5px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] bg-transparent outline-none"
                />
              </div>
              <div className="mt-4">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-secondary)] mb-2.5">
                  Popular Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_SEARCHES.map((s) => (
                    <button
                      key={s}
                      className="text-[12px] text-[var(--color-text-primary)] border border-[var(--color-border-subtle)] px-3 py-1.5 hover:border-[var(--color-text-primary)] transition-colors duration-150"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── Account panel ── */}
          {openUtil === "account" && (
            <div>
              <Link
                href="/account/login"
                onClick={() => setOpenUtil(null)}
                className="flex items-center justify-between px-5 py-3.5 text-[13.5px] font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-surface-muted)] transition-colors duration-150 border-b border-[var(--color-border-subtle)]"
              >
                Sign In
                <span className="text-[var(--color-text-secondary)] text-[12px]">→</span>
              </Link>
              <Link
                href="/account/register"
                onClick={() => setOpenUtil(null)}
                className="flex items-center justify-between px-5 py-3.5 text-[13.5px] font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-surface-muted)] transition-colors duration-150 border-b border-[var(--color-border-subtle)]"
              >
                Create Account
                <span className="text-[var(--color-text-secondary)] text-[12px]">→</span>
              </Link>
              <Link
                href="/track-order"
                onClick={() => setOpenUtil(null)}
                className="flex items-center justify-between px-5 py-3.5 text-[13px] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-muted)] transition-colors duration-150"
              >
                Track Your Order
                <span className="text-[12px]">→</span>
              </Link>
            </div>
          )}

          {/* ── Wishlist panel ── */}
          {openUtil === "wishlist" && (
            <div className="p-5 text-center">
              <p className="text-[13.5px] font-medium text-[var(--color-text-primary)] mb-1.5">
                Your wishlist is empty.
              </p>
              <p className="text-[12.5px] text-[var(--color-text-secondary)] mb-5 leading-relaxed">
                Add items you love to revisit them later.
              </p>
              <Link
                href="/collections"
                onClick={() => setOpenUtil(null)}
                className="inline-block text-[11.5px] font-medium uppercase tracking-[0.18em] border border-[var(--color-text-primary)] px-6 py-2.5 hover:bg-[var(--color-text-primary)] hover:text-[var(--color-background)] transition-colors duration-150"
              >
                Browse Collection
              </Link>
            </div>
          )}

          {/* ── Bag panel ── */}
          {openUtil === "bag" && (
            <div className="p-5 text-center">
              <p className="text-[13.5px] font-medium text-[var(--color-text-primary)] mb-1.5">
                Your bag is empty.
              </p>
              <p className="text-[12.5px] text-[var(--color-text-secondary)] mb-5 leading-relaxed">
                Add items to start your order.
              </p>
              <Link
                href="/collections"
                onClick={() => setOpenUtil(null)}
                className="inline-block text-[11.5px] font-medium uppercase tracking-[0.18em] border border-[var(--color-text-primary)] px-6 py-2.5 hover:bg-[var(--color-text-primary)] hover:text-[var(--color-background)] transition-colors duration-150"
              >
                Shop All
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
