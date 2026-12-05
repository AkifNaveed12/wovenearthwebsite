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
} as const;
