import { Truck, MapPin, Headphones } from "lucide-react";

const SERVICES = [
  {
    Icon: Truck,
    title: "Free Shipping",
    desc: "Buy 2 suits and get a free delivery",
  },
  {
    Icon: MapPin,
    title: "Track Your Order",
    desc: "Contact on WhatsApp after purchase to receive tracking ID",
  },
  {
    Icon: Headphones,
    title: "Customer Support",
    desc: "Monday to Saturday, 9 am to 6 pm",
  },
];

export function ServiceStrip() {
  return (
    <section
      aria-label="Service information"
      className="border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-subtle)]"
    >
      <div
        className="mx-auto px-[var(--content-padding)] py-12 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6"
        style={{ maxWidth: "var(--content-max-width)" }}
      >
        {SERVICES.map(({ Icon, title, desc }) => (
          <div
            key={title}
            className="flex flex-col items-center text-center gap-3"
          >
            <Icon
              size={22}
              strokeWidth={1.5}
              className="text-[var(--color-accent)]"
            />
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--color-text-primary)] mb-1">
                {title}
              </p>
              <p className="text-[13px] leading-relaxed text-[var(--color-text-secondary)]">
                {desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
