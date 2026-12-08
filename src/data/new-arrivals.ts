export type NewArrivalCard = {
  image: string;
  alt: string;
  label: string;
  href: string;
  focal?: string;
};

const NH = "/images/amendment-images/non-hanger-images";

export const newArrivalCards: NewArrivalCard[] = [
  {
    image: `${NH}/image.png`,
    alt: "New arrival embroidered suit — Wovenearth",
    label: "New Arrivals",
    href: "/new-arrivals",
    focal: "50% 30%",
  },
  {
    image: `${NH}/image (1).png`,
    alt: "Embroidered 2-piece suit — Wovenearth",
    label: "2-Piece Suits",
    href: "/collections/two-piece-suits",
    focal: "50% 30%",
  },
  {
    image: `${NH}/image (2).png`,
    alt: "Embroidered kurti — Wovenearth",
    label: "Kurtis",
    href: "/collections/kurtis",
    focal: "50% 30%",
  },
  {
    image: `${NH}/image (3).png`,
    alt: "Printed suit — Wovenearth",
    label: "Printed",
    href: "/collections/printed-kurtis",
    focal: "50% 30%",
  },
  {
    image: `${NH}/image (4).png`,
    alt: "Embroidered 3-piece suit — Wovenearth",
    label: "Embroidered",
    href: "/collections/embroidered-kurtis",
    focal: "50% 30%",
  },
];
