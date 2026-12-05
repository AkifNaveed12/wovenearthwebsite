"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, ChevronDown, Menu, Search, Heart, ShoppingBag } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { navigationItems } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { IconButton } from "@/components/ui/icon-button";

type UtilPanel = "search" | "wishlist" | "bag";

const POPULAR_SEARCHES = [
  "Embroidered kurtis",
  "2-piece suits",
  "Cotton lawn",
  "Winter collection",
];

// Total sticky header height: announcement (36px) + nav bar (64px)
const HEADER_TOP = "calc(var(--announcement-height) + var(--header-height))";

export function MobileNavigation() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [openUtil, setOpenUtil] = useState<UtilPanel | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const openDrawer = useCallback(() => {
    setOpenUtil(null);
    setIsDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    setIsDrawerOpen(false);
    setOpenGroup(null);
  }, []);

  const toggleUtil = useCallback((panel: UtilPanel) => {
    setIsDrawerOpen(false);
    setOpenUtil((p) => (p === panel ? null : panel));
  }, []);

  const closeUtil = useCallback(() => setOpenUtil(null), []);

  /* Prevent body scroll while drawer or util panel is open */
  useEffect(() => {
    const lock = isDrawerOpen || !!openUtil;
    document.body.style.overflow = lock ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen, openUtil]);

  /* Close on Escape */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (openUtil) closeUtil();
        else if (isDrawerOpen) closeDrawer();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isDrawerOpen, openUtil, closeDrawer, closeUtil]);

  return (
    <>
      {/* ── Mobile header bar ─────────────────────────── */}
      <div className="flex lg:hidden h-[var(--header-height)] items-center justify-between w-full">
        {/* Logo */}
        <Link href="/" aria-label={`${siteConfig.name} — home`} className="block">
          <Image src="/logo.png" alt={siteConfig.name} height={44} width={44} className="object-contain" style={{ mixBlendMode: "multiply" }} priority />
        </Link>

        {/* Utility icons + hamburger */}
        <div className="flex items-center gap-0.5">
          <IconButton
            label="Search"
            aria-expanded={openUtil === "search"}
            onClick={() => toggleUtil("search")}
            className={openUtil === "search" ? "bg-[var(--color-surface-muted)]" : ""}
          >
            <Search size={18} strokeWidth={1.5} />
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
          <button
            aria-label="Open navigation menu"
            aria-expanded={isDrawerOpen}
            aria-controls="mobile-drawer"
            onClick={openDrawer}
            className="flex items-center justify-center h-9 w-9 text-[var(--color-text-primary)] hover:bg-[var(--color-surface-muted)] rounded-sm transition-colors duration-150"
          >
            <Menu size={22} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* ── Utility panel (mobile) ─────────────────────── */}
      {openUtil && (
        <>
          {/* Backdrop */}
          <div
            className="fixed z-40 lg:hidden bg-black/20"
            style={{ top: HEADER_TOP, left: 0, right: 0, bottom: 0 }}
            onClick={closeUtil}
            aria-hidden="true"
          />
          {/* Panel */}
          <div
            className="fixed z-50 lg:hidden bg-[var(--color-background)] border-b border-[var(--color-border-subtle)] shadow-sm"
            style={{ top: HEADER_TOP, left: 0, right: 0 }}
          >
            {openUtil === "search" && (
              <div className="px-4 py-4">
                <div className="flex items-center gap-2.5 border border-[var(--color-border-subtle)] px-3 py-2.5">
                  <Search
                    size={15}
                    strokeWidth={1.5}
                    className="flex-none text-[var(--color-text-secondary)]"
                  />
                  <input
                    autoFocus
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Wovenearth…"
                    className="flex-1 text-[13.5px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] bg-transparent outline-none"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery("")} aria-label="Clear search">
                      <X size={14} className="text-[var(--color-text-secondary)]" />
                    </button>
                  )}
                </div>
                <div className="mt-4 pb-1">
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

            {openUtil === "wishlist" && (
              <div className="px-4 py-6 text-center">
                <p className="text-[13.5px] font-medium text-[var(--color-text-primary)] mb-1.5">
                  Your wishlist is empty.
                </p>
                <p className="text-[12.5px] text-[var(--color-text-secondary)] mb-5 leading-relaxed">
                  Add items you love to revisit them later.
                </p>
                <Link
                  href="/collections"
                  onClick={closeUtil}
                  className="inline-block text-[11.5px] font-medium uppercase tracking-[0.18em] border border-[var(--color-text-primary)] px-6 py-2.5 hover:bg-[var(--color-text-primary)] hover:text-[var(--color-background)] transition-colors duration-150"
                >
                  Browse Collection
                </Link>
              </div>
            )}

            {openUtil === "bag" && (
              <div className="px-4 py-6 text-center">
                <p className="text-[13.5px] font-medium text-[var(--color-text-primary)] mb-1.5">
                  Your bag is empty.
                </p>
                <p className="text-[12.5px] text-[var(--color-text-secondary)] mb-5 leading-relaxed">
                  Add items to start your order.
                </p>
                <Link
                  href="/collections"
                  onClick={closeUtil}
                  className="inline-block text-[11.5px] font-medium uppercase tracking-[0.18em] border border-[var(--color-text-primary)] px-6 py-2.5 hover:bg-[var(--color-text-primary)] hover:text-[var(--color-background)] transition-colors duration-150"
                >
                  Shop All
                </Link>
              </div>
            )}
          </div>
        </>
      )}

      {/* ── Overlay ───────────────────────────────────── */}
      <AnimatePresence>
        {isDrawerOpen && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/30 z-40 lg:hidden"
            onClick={closeDrawer}
          />
        )}
      </AnimatePresence>

      {/* ── Drawer panel ──────────────────────────────── */}
      <AnimatePresence>
        {isDrawerOpen && (
          <motion.div
            id="mobile-drawer"
            role="dialog"
            aria-label="Navigation menu"
            aria-modal="true"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: [0.32, 0, 0.67, 0] }}
            className="fixed right-0 top-0 h-full w-[min(360px,100vw)] bg-[var(--color-background)] z-50 flex flex-col shadow-xl lg:hidden"
          >
            {/* Drawer header */}
            <div className="flex items-center justify-between px-6 h-[var(--header-height)] border-b border-[var(--color-border-subtle)] flex-shrink-0">
              <span className="text-sm font-semibold tracking-widest uppercase text-[var(--color-text-secondary)]">
                Menu
              </span>
              <button
                aria-label="Close navigation menu"
                onClick={closeDrawer}
                className="flex items-center justify-center h-10 w-10 text-[var(--color-text-primary)] hover:bg-[var(--color-surface-muted)] rounded-sm transition-colors duration-150"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            {/* Nav items */}
            <nav
              aria-label="Mobile navigation"
              className="flex-1 overflow-y-auto py-4"
            >
              <ul role="list">
                {navigationItems.map((item) => {
                  const hasGroups = !!(item.groups && item.groups.length > 0);
                  const isExpanded = openGroup === item.label;

                  return (
                    <li key={item.href} className="border-b border-[var(--color-border-subtle)]">
                      {hasGroups ? (
                        <>
                          <button
                            aria-expanded={isExpanded}
                            onClick={() =>
                              setOpenGroup((prev) =>
                                prev === item.label ? null : item.label
                              )
                            }
                            className="flex w-full items-center justify-between px-6 py-4 text-[14px] font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-surface-muted)] transition-colors duration-150"
                          >
                            {item.label}
                            <motion.span
                              animate={{ rotate: isExpanded ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                              className="flex items-center"
                            >
                              <ChevronDown
                                size={16}
                                strokeWidth={1.5}
                                className="text-[var(--color-text-secondary)]"
                              />
                            </motion.span>
                          </button>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.22, ease: "easeInOut" }}
                                className="overflow-hidden bg-[var(--color-surface-muted)]"
                              >
                                {item.groups!.map((group) => (
                                  <div key={group.heading} className="px-6 py-4">
                                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-[var(--color-text-secondary)]">
                                      {group.heading}
                                    </p>
                                    <ul role="list" className="flex flex-col gap-3">
                                      {group.links.map((link) => (
                                        <li key={link.href}>
                                          <Link
                                            href={link.href}
                                            onClick={closeDrawer}
                                            className="text-[13.5px] text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors duration-150"
                                          >
                                            {link.label}
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={closeDrawer}
                          className="flex px-6 py-4 text-[14px] font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-surface-muted)] transition-colors duration-150"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>

              {/* Account links in drawer */}
              <div className="mt-6 px-6">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-secondary)] mb-3">
                  My Account
                </p>
                <ul role="list" className="flex flex-col gap-3">
                  <li>
                    <Link
                      href="/account/login"
                      onClick={closeDrawer}
                      className="text-[13.5px] font-medium text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors duration-150"
                    >
                      Sign In
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/account/register"
                      onClick={closeDrawer}
                      className="text-[13.5px] text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors duration-150"
                    >
                      Create Account
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/track-order"
                      onClick={closeDrawer}
                      className="text-[13.5px] text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors duration-150"
                    >
                      Track Your Order
                    </Link>
                  </li>
                </ul>
              </div>
            </nav>

            {/* Drawer footer */}
            <div className="px-6 py-5 border-t border-[var(--color-border-subtle)] flex-shrink-0">
              <p className="text-[11px] text-[var(--color-text-secondary)] tracking-wide">
                {siteConfig.name} · Contemporary Women&apos;s Wear
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
