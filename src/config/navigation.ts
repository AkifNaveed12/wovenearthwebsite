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
        image: "/images/amendment-images/non-hanger-images/image.png",
        alt: "New arrival embroidered suit — Wovenearth",
        label: "New Arrivals",
        href: "/new-arrivals",
        focal: "50% 30%",
      },
      {
        image: "/images/amendment-images/non-hanger-images/image (1).png",
        alt: "Embroidered 2-piece suit — Wovenearth",
        label: "2-Piece Suits",
        href: "/collections/two-piece-suits",
        focal: "50% 30%",
      },
      {
        image: "/images/amendment-images/non-hanger-images/image (2).png",
        alt: "Embroidered kurti — Wovenearth",
        label: "Kurtis",
        href: "/collections/kurtis",
        focal: "50% 30%",
      },
      {
        image: "/images/amendment-images/non-hanger-images/image (3).png",
        alt: "Printed suit — Wovenearth",
        label: "Printed",
        href: "/collections/printed-kurtis",
        focal: "50% 30%",
      },
      {
        image: "/images/amendment-images/non-hanger-images/image (4).png",
        alt: "Embroidered 3-piece suit — Wovenearth",
        label: "Embroidered",
        href: "/collections/embroidered-kurtis",
        focal: "50% 30%",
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
    featuredImage: "/images/Original-images/hero/dark-green-suit-image.png",
    featuredImageAlt: "Black & pink embroidered khaddar suit — Copperz",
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
    featuredImage: "/images/Original-images/description-page-main-images/blue-suit-description-page-main-image.png",
    featuredImageAlt: "Royal blue embroidered 2-piece suit — Copperz",
  },
  {
    label: "Collections",
    href: "/collections",
  },
];
