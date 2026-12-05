export type Product = {
  id: string;
  name: string;
  fabric: string;
  price: number;
  image: string;
  alt: string;
  href: string;
};

const BASE = "/images/Original-images/5_look_original_product_images_set";

export const products: Product[] = [
  {
    id: "p1",
    name: "Black & Pink Embroidered 2-Piece",
    fabric: "Khaddar",
    price: 5900,
    image: `${BASE}/01_black_magenta/02_product_card.jpg`,
    alt: "Black khaddar suit with hot pink embroidery — Copperz",
    href: "/products/black-pink-embroidered-2piece",
  },
  {
    id: "p2",
    name: "Sage & Red Embroidered 2-Piece",
    fabric: "Cotton Lawn",
    price: 5500,
    image: `${BASE}/02_sage_red/02_product_card.jpg`,
    alt: "Sage green suit with red embroidery — Copperz",
    href: "/products/sage-red-embroidered-2piece",
  },
  {
    id: "p3",
    name: "Royal Blue Embroidered 2-Piece",
    fabric: "Khaddar",
    price: 6200,
    image: `${BASE}/03_royal_blue_red/02_product_card.jpg`,
    alt: "Royal blue suit with red embroidery — Copperz",
    href: "/products/royal-blue-embroidered-2piece",
  },
  {
    id: "p4",
    name: "Maroon & Gold Embroidered 2-Piece",
    fabric: "Khaddar",
    price: 6800,
    image: `${BASE}/04_maroon_cream/02_product_card.jpg`,
    alt: "Maroon suit with gold embroidery — Copperz",
    href: "/products/maroon-gold-embroidered-2piece",
  },
  {
    id: "p5",
    name: "Deep Brown Embroidered 3-Piece",
    fabric: "Khaddar",
    price: 8500,
    image: `${BASE}/05_deep_brown_dupatta/02_product_card.jpg`,
    alt: "Deep brown suit with gold embroidery and dupatta — Copperz",
    href: "/products/deep-brown-embroidered-3piece",
  },
];
