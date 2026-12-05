/**
 * Navigation configuration for Copperz storefront.
 *
 * PROVISIONAL: Sub-category labels are illustrative only. Confirm the
 * final product taxonomy with the client before treating them as
 * permanent catalogue structure.
 *
 * PROVISIONAL: "Sale" is omitted until the client confirms it will be used.
 */

import type { NavigationItem } from "@/types/navigation";

export const navigationItems: NavigationItem[] = [
  {
    label: "New Arrivals",
    href: "/new-arrivals",
    imageCards: [
      {
        image: "/images/campaigns/pexels-khezez-23490256.jpg",
        alt: "Model in grey suit with sheer dupatta",
        label: "New Arrivals",
        href: "/new-arrivals",
        focal: "50% 20%",
      },
      {
        image: "/images/campaigns/pexels-dhanno-20777205.jpg",
        alt: "Two models in embroidered pink 2-piece suit and rust kurti",
        label: "2-Piece Suits",
        href: "/collections/two-piece-suits",
        focal: "50% 15%",
      },
      {
        image: "/images/campaigns/pexels-fahadputhawala-33335070.jpg",
        alt: "Model in dark printed kurti at a heritage archway",
        label: "Kurtis",
        href: "/collections/kurtis",
        focal: "50% 10%",
      },
      {
        image: "/images/campaigns/pexels-divyam-arora-260498068-31310996.jpg",
        alt: "Model in floral printed kurti against a saffron wall",
        label: "Printed",
        href: "/collections/printed-kurtis",
        focal: "60% 15%",
      },
      {
        image: "/images/campaigns/pexels-montage-art-media-3910955-6705270.jpg",
        alt: "Model in embroidered white kurti in a garden setting",
        label: "Embroidered",
        href: "/collections/embroidered-kurtis",
        focal: "50% 10%",
      },
    ],
  },
  {
    label: "Kurtis",
    href: "/collections/kurtis",
    groups: [
      {
        heading: "Explore Kurtis",
        links: [
          { label: "All Kurtis", href: "/collections/kurtis" },
          {
            label: "Printed Kurtis",
            href: "/collections/printed-kurtis",
          },
          {
            label: "Embroidered Kurtis",
            href: "/collections/embroidered-kurtis",
          },
          {
            label: "Casual Kurtis",
            href: "/collections/casual-kurtis",
          },
        ],
      },
    ],
    featuredImage: "/images/campaigns/nav-kurtis.jpg",
    featuredImageAlt: "Copperz kurtis editorial",
  },
  {
    label: "2-Piece Suits",
    href: "/collections/two-piece-suits",
    groups: [
      {
        heading: "Explore 2-Piece Suits",
        links: [
          {
            label: "All 2-Piece Suits",
            href: "/collections/two-piece-suits",
          },
          {
            label: "Printed Suits",
            href: "/collections/printed-suits",
          },
          {
            label: "Embroidered Suits",
            href: "/collections/embroidered-suits",
          },
        ],
      },
    ],
    featuredImage: "/images/campaigns/nav-two-piece-suit.jpg",
    featuredImageAlt: "Copperz two-piece suits editorial",
  },
  {
    label: "Collections",
    href: "/collections",
  },
];
