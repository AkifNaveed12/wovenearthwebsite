export type NewArrivalCard = {
  image: string;
  alt: string;
  label: string;
  href: string;
  focal?: string;
};

const BASE = "/images/Original-images/5_look_original_product_images_set";

export const newArrivalCards: NewArrivalCard[] = [
  {
    image: `${BASE}/01_black_magenta/01_hero_editorial.jpg`,
    alt: "Black khaddar suit with hot pink embroidery — new arrivals",
    label: "New Arrivals",
    href: "/new-arrivals",
    focal: "50% 30%",
  },
  {
    image: `${BASE}/02_sage_red/01_hero_editorial.jpg`,
    alt: "Sage green suit with red embroidery — 2-piece suits",
    label: "2-Piece Suits",
    href: "/collections/two-piece-suits",
    focal: "50% 30%",
  },
  {
    image: `${BASE}/03_royal_blue_red/01_hero_editorial.jpg`,
    alt: "Royal blue suit with red embroidery — kurtis",
    label: "Kurtis",
    href: "/collections/kurtis",
    focal: "50% 30%",
  },
  {
    image: `${BASE}/04_maroon_cream/01_hero_editorial.jpg`,
    alt: "Maroon suit with gold embroidery — printed collection",
    label: "Printed",
    href: "/collections/printed-kurtis",
    focal: "50% 30%",
  },
  {
    image: `${BASE}/05_deep_brown_dupatta/01_hero_editorial.jpg`,
    alt: "Deep brown 3-piece suit with gold embroidery and dupatta — embroidered",
    label: "Embroidered",
    href: "/collections/embroidered-kurtis",
    focal: "50% 30%",
  },
];
