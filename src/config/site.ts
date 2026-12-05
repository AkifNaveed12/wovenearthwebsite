/**
 * Site-wide configuration for Copperz storefront.
 *
 * PROVISIONAL: All copy and links are placeholder. Replace with
 * approved brand content before any client-facing presentation.
 */
export const siteConfig = {
  /** PROVISIONAL: Use text wordmark until official logo file is supplied */
  name: "WOVENEARTH",
  description:
    "Contemporary women's kurtis and two-piece suits, crafted with intention.",
  url: "https://wovenearth.com", // PROVISIONAL — confirm domain with client

  /** Announcement bar */
  announcement: {
    text: "Free delivery on orders over Rs. 2,500",
    linkLabel: "Shop Now",
    linkHref: "/new-arrivals",
  },

  /** Hero section copy — PROVISIONAL, replace with approved brand copy */
  hero: {
    eyebrow: "THE NEW COLLECTION",
    heading: "Everyday elegance,\nthoughtfully made.",
    subheading:
      "Explore contemporary kurtis and two-piece suits designed for effortless style.",
    cta: {
      label: "Explore the Collection",
      href: "/collections",
    },
  },
  // UPDATE THIS: WhatsApp number in international format without + or spaces
  whatsappNumber: "923010040014",

  paymentAccounts: {
    easypaisa:  { label: "Easypaisa",   number: "0300-0000000" },
    jazzcash:   { label: "JazzCash",    number: "0300-0000000" },
    sadapay:    { label: "SadaPay",     number: "0300-0000000" },
    nayapay:    { label: "NayaPay",     number: "0300-0000000" },
    bank:       { label: "Bank Account", details: "Bank Name · A/C: 0000000000000 · IBAN: PK00XXXX0000000000000000" },
  },
} as const;
