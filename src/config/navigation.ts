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
        image: "/images/Original-images/5_look_original_product_images_set/01_black_magenta/01_hero_editorial.jpg",
        alt: "Black khaddar suit with hot pink embroidery",
        label: "New Arrivals",
        href: "/new-arrivals",
        focal: "50% 30%",
      },
      {
        image: "/images/Original-images/5_look_original_product_images_set/02_sage_red/01_hero_editorial.jpg",
        alt: "Sage green suit with red embroidery",
        label: "2-Piece Suits",
        href: "/collections/two-piece-suits",
        focal: "50% 30%",
      },
      {
        image: "/images/Original-images/5_look_original_product_images_set/03_royal_blue_red/01_hero_editorial.jpg",
        alt: "Royal blue suit with red embroidery",
        label: "Kurtis",
        href: "/collections/kurtis",
        focal: "50% 30%",
      },
      {
        image: "/images/Original-images/5_look_original_product_images_set/04_maroon_cream/01_hero_editorial.jpg",
        alt: "Maroon suit with gold embroidery",
        label: "Printed",
        href: "/collections/printed-kurtis",
        focal: "50% 30%",
      },
      {
        image: "/images/Original-images/5_look_original_product_images_set/05_deep_brown_dupatta/01_hero_editorial.jpg",
        alt: "Deep brown 3-piece suit with gold embroidery and dupatta",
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
