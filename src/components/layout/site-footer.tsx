"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

const SHOP_LINKS = [
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Kurtis", href: "/collections/kurtis" },
  { label: "2-Piece Suits", href: "/collections/two-piece-suits" },
  { label: "All Collections", href: "/collections" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function SocialIcon({
  size = 20,
  d,
  viewBox = "0 0 24 24",
}: {
  size?: number;
  d: string;
  viewBox?: string;
}) {
  return (
    <svg width={size} height={size} viewBox={viewBox} fill="currentColor" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const SOCIAL_ICONS = {
  instagram:
    "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z",
  facebook:
    "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  tiktok:
    "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V9.07a8.16 8.16 0 0 0 4.77 1.52V7.14a4.85 4.85 0 0 1-1-.45z",
};

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) { setStatus("error"); return; }
    // shortcut: UI-only — wire to email service before launch
    setStatus("success");
    setEmail("");
  };

  return (
    <footer className="bg-[var(--color-text-primary)] text-white">
      {/* 3-column main */}
      <div
        className="mx-auto px-[var(--content-padding)] pt-14 pb-10 grid grid-cols-1 md:grid-cols-3 gap-10"
        style={{ maxWidth: "var(--content-max-width)" }}
      >
        {/* Col 1: Shop */}
        <div>
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/50">
            Shop
          </p>
          <ul className="flex flex-col gap-2.5">
            {SHOP_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-[13.5px] text-white/70 hover:text-white transition-colors duration-150">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/50">
              Contact
            </p>
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13.5px] text-white/70 hover:text-white transition-colors duration-150"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* Col 2: Socials */}
        <div>
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/50">
            Our Socials
          </p>
          <div className="flex gap-4">
            {(
              [
                { key: "instagram", label: "Instagram", href: "https://instagram.com" },
                { key: "facebook", label: "Facebook", href: "https://facebook.com" },
                { key: "tiktok", label: "TikTok", href: "https://tiktok.com" },
              ] as const
            ).map(({ key, label, href }) => (
              <a
                key={key}
                href={href}
                aria-label={`Wovenearth on ${label}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/65 hover:text-white transition-colors duration-150"
              >
                <SocialIcon size={20} d={SOCIAL_ICONS[key]} />
              </a>
            ))}
          </div>
        </div>

        {/* Col 3: Newsletter */}
        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
            Stay in the Loop
          </p>
          <form onSubmit={handleSubscribe} className="flex" noValidate>
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setStatus("idle"); }}
              placeholder="Your email address"
              aria-label="Email address for newsletter"
              className="flex-1 min-w-0 bg-white/10 border border-white/20 px-4 py-2.5 text-[13px] text-white placeholder-white/35 focus:outline-none focus:border-white/50 transition-colors duration-150"
            />
            <button
              type="submit"
              className="flex-none px-5 py-2.5 bg-white text-[var(--color-text-primary)] text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-white/90 transition-colors duration-150"
            >
              Subscribe
            </button>
          </form>
          {status === "error" && (
            <p className="mt-2 text-[12px] text-red-400">Please enter a valid email address.</p>
          )}
          {status === "success" && (
            <p className="mt-2 text-[12px] text-emerald-400">You&apos;re subscribed. Thank you!</p>
          )}
        </div>
      </div>

      {/* Copyright row */}
      <div className="border-t border-white/10">
        <div
          className="mx-auto px-[var(--content-padding)] py-5 flex items-center justify-center"
          style={{ maxWidth: "var(--content-max-width)" }}
        >
          <p className="text-[11.5px] text-white/35">
            © 2026 Wovenearth. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
