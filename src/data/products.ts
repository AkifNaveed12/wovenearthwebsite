export type Product = {
  id: string;
  name: string;
  fabric: string;
  price: number;
  image: string;
  alt: string;
  href: string;
  description: string;
  gallery: string[];
};

const SET = "/images/Original-images/5_look_original_product_images_set";
const ORI = "/images/Original-images";

export const products: Product[] = [
  {
    id: "p1",
    name: "Black & Pink Embroidered 2-Piece",
    fabric: "Khaddar",
    price: 5900,
    image: `${SET}/01_black_magenta/02_product_card.jpg`,
    alt: "Black khaddar suit with hot pink embroidery — Copperz",
    href: "/products/black-pink-embroidered-2piece",
    description:
      "Bold in black khaddar with striking hot pink embroidery at the neckline, hem, and sleeves. A statement 2-piece suit that pairs casual ease with artisan craft. Fully lined, relaxed silhouette.",
    gallery: [
      `${SET}/01_black_magenta/03_product_detail_front.jpg`,
      `${SET}/01_black_magenta/02_product_card.jpg`,
      `${SET}/01_black_magenta/04_neckline_embroidery_detail.jpg`,
      `${SET}/01_black_magenta/05_additional_embroidery_detail.jpg`,
      `${SET}/01_black_magenta/01_hero_editorial.jpg`,
    ],
  },
  {
    id: "p2",
    name: "Sage & Red Embroidered 2-Piece",
    fabric: "Cotton Lawn",
    price: 5500,
    image: `${SET}/02_sage_red/02_product_card.jpg`,
    alt: "Sage green suit with red embroidery — Copperz",
    href: "/products/sage-red-embroidered-2piece",
    description:
      "Soft sage green meets vivid red embroidery in a cotton lawn 2-piece that moves as beautifully as it looks. Relaxed silhouette, season-spanning colour. Machine washable.",
    gallery: [
      `${SET}/02_sage_red/03_product_detail_front.jpg`,
      `${SET}/02_sage_red/02_product_card.jpg`,
      `${SET}/02_sage_red/04_neckline_embroidery_detail.jpg`,
      `${SET}/02_sage_red/05_additional_embroidery_detail.jpg`,
      `${SET}/02_sage_red/01_hero_editorial.jpg`,
    ],
  },
  {
    id: "p3",
    name: "Royal Blue Embroidered 2-Piece",
    fabric: "Khaddar",
    price: 6200,
    image: `${SET}/03_royal_blue_red/02_product_card.jpg`,
    alt: "Royal blue suit with red embroidery — Copperz",
    href: "/products/royal-blue-embroidered-2piece",
    description:
      "Royal blue khaddar with diagonal red embroidery and a wide-leg silhouette. The kind of piece that makes an entrance — elevated enough for festivities, easy enough for daily wear.",
    gallery: [
      `${ORI}/description-page-main-images/blue-suit-description-page-main-image.png`,
      `${SET}/03_royal_blue_red/03_product_detail_front.jpg`,
      `${ORI}/description-page-more-product-images/blue-suit-description-page-more-image-1.png`,
      `${ORI}/description-page-more-product-images/blue-suit-description-page-more-image-2.png`,
      `${ORI}/description-page-more-product-images/blue-suit-description-page-more-image-3.png`,
      `${ORI}/description-page-more-product-images/blue-suit-description-page-more-image-4.png`,
      `${SET}/03_royal_blue_red/04_neckline_embroidery_detail.jpg`,
      `${SET}/03_royal_blue_red/05_additional_embroidery_detail.jpg`,
    ],
  },
  {
    id: "p4",
    name: "Maroon & Gold Embroidered 2-Piece",
    fabric: "Khaddar",
    price: 6800,
    image: `${SET}/04_maroon_cream/02_product_card.jpg`,
    alt: "Maroon suit with gold embroidery — Copperz",
    href: "/products/maroon-gold-embroidered-2piece",
    description:
      "Deep maroon with intricate gold medallion embroidery — a timeless 2-piece for festivities, dinners, and every occasion in between. Rich khaddar fabric with a beautiful drape.",
    gallery: [
      `${SET}/04_maroon_cream/03_product_detail_front.jpg`,
      `${SET}/04_maroon_cream/02_product_card.jpg`,
      `${SET}/04_maroon_cream/04_neckline_embroidery_detail.jpg`,
      `${SET}/04_maroon_cream/05_additional_embroidery_detail.jpg`,
      `${SET}/04_maroon_cream/01_hero_editorial.jpg`,
    ],
  },
  {
    id: "p5",
    name: "Deep Brown Embroidered 3-Piece",
    fabric: "Khaddar",
    price: 8500,
    image: `${SET}/05_deep_brown_dupatta/02_product_card.jpg`,
    alt: "Deep brown suit with gold embroidery and dupatta — Copperz",
    href: "/products/deep-brown-embroidered-3piece",
    description:
      "Deep brown khaddar with gold embroidery and a matching embroidered dupatta. Our most complete set — crafted for the woman who dresses with intention. Includes kurti, trousers, and dupatta.",
    gallery: [
      `${ORI}/description-page-main-images/brown-suit-description-page-main-image.png`,
      `${SET}/05_deep_brown_dupatta/03_product_detail_front.jpg`,
      `${ORI}/description-page-more-product-images/brown-suit-description-page-more-image-1.png`,
      `${ORI}/description-page-more-product-images/brown-suit-description-page-more-image-2.png`,
      `${ORI}/description-page-more-product-images/brown-suit-description-page-more-image-3.png`,
      `${ORI}/description-page-more-product-images/brown-suit-description-page-more-image-4.png`,
      `${SET}/05_deep_brown_dupatta/04_neckline_embroidery_detail.jpg`,
      `${SET}/05_deep_brown_dupatta/05_additional_embroidery_detail.jpg`,
    ],
  },
];
