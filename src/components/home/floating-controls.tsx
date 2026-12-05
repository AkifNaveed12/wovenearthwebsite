"use client";

import { useState, useEffect } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";

export function FloatingControls() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-5 z-50 flex flex-col gap-2.5">
      <a
        href="/contact"
        aria-label="Customer support"
        className="w-11 h-11 flex items-center justify-center bg-[var(--color-accent)] text-white shadow-md hover:opacity-90 transition-opacity duration-150"
      >
        <MessageCircle size={18} strokeWidth={1.5} />
      </a>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className="w-11 h-11 flex items-center justify-center bg-[var(--color-text-primary)] text-white shadow-md hover:opacity-80 transition-opacity duration-150"
      >
        <ArrowUp size={18} strokeWidth={1.5} />
      </button>
    </div>
  );
}
