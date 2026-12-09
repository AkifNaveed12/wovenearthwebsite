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
  sizes?: string[];
};

const SET = "/images/Original-images/5_look_original_product_images_set";
const ORI = "/images/Original-images";
const AME = "/images/amendment-images";

export const products: Product[] = [
  {
    id: "p1",
    name: "Deep Green & Pink Embroidered 2-Piece",
    fabric: "Khaddar",
    price: 5900,
    image: "/images/deepgreen/image (6).png",
    alt: "Deep green khaddar suit with pink embroidery — Wovenearth",
    href: "/products/deep-green-pink-embroidered-2piece",
    description:
      "Bold deep green khaddar with striking hot pink embroidery at the neckline, hem, and sleeves. A statement 2-piece suit that pairs casual ease with artisan craft. Fully lined, relaxed silhouette.",
    gallery: [
      `${SET}/01_black_magenta/03_product_detail_front.jpg`,
      `${SET}/01_black_magenta/02_product_card.jpg`,
      `${SET}/01_black_magenta/04_neckline_embroidery_detail.jpg`,
      `${SET}/01_black_magenta/05_additional_embroidery_detail.jpg`,
      `${SET}/01_black_magenta/01_hero_editorial.jpg`,
    ],
    sizes: ["M"],
  },
  {
    id: "p2",
    name: "Sage & Red Embroidered 2-Piece",
    fabric: "Cotton Lawn",
    price: 5500,
    image: `${AME}/sage-and-red-new-images/new-product-image.png`,
    alt: "Sage green suit with red embroidery — Wovenearth",
    href: "/products/sage-red-embroidered-2piece",
    description:
      "Soft sage green meets vivid red embroidery in a cotton lawn 2-piece that moves as beautifully as it looks. Relaxed silhouette, season-spanning colour. Machine washable.",
    gallery: [
      `${AME}/sage-and-red-new-images/new-product-image.png`,
      `${AME}/sage-and-red-new-images/descrption-image-1.png`,
      `${AME}/sage-and-red-new-images/descrption-image-2.png`,
      `${AME}/sage-and-red-new-images/descrption-image-3.png`,
    ],
  },
  {
    id: "p3",
    name: "Royal Blue Embroidered 2-Piece",
    fabric: "Khaddar",
    price: 6200,
    image: "/images/Original-images/product-card-image/blue-suit-product-card-image.png",
    alt: "Royal blue suit with red embroidery — Wovenearth",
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
    sizes: ["M", "L", "XL"],
  },
  {
    id: "p4",
    name: "Dark Blue Embroidered 3-Piece",
    fabric: "Khaddar",
    price: 6800,
    image: `${AME}/dark-blue-addition/product-card-image.png`,
    alt: "Dark blue embroidered 3-piece suit — Wovenearth",
    href: "/products/dark-blue-embroidered-3piece",
    description:
      "Rich midnight blue khaddar with intricate embroidery on a fully tailored 3-piece silhouette. A complete set — kurti, trousers, and dupatta — crafted for the woman who dresses with intention.",
    gallery: [
      `${AME}/dark-blue-addition/product-card-image.png`,
      `${AME}/dark-blue-addition/description-image-2.png`,
      `${AME}/dark-blue-addition/description-image-3.png`,
    ],
    sizes: ["M", "L", "XL"],
  },
  {
    id: "p5",
    name: "Deep Brown Embroidered 3-Piece",
    fabric: "Khaddar",
    price: 8500,
    image: `${AME}/non-hanger-images/image (2).png`,
    alt: "Deep brown suit with gold embroidery and dupatta — Wovenearth",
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
    sizes: ["S", "M", "L", "XL"],
  },
];
