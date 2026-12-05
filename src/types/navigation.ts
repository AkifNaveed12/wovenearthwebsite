export type NavLinkItem = {
  label: string;
  href: string;
};

export type NavGroup = {
  heading: string;
  links: NavLinkItem[];
};

/** Image card shown in the New Arrivals image-grid mega-menu */
export type NavImageCard = {
  image: string;
  alt: string;
  label: string;
  href: string;
  focal?: string;
};

export type NavigationItem = {
  label: string;
  href: string;
  /** Text-column mega-menu (Kurtis, 2-Piece Suits) */
  groups?: NavGroup[];
  /** Image-card mega-menu (New Arrivals) */
  imageCards?: NavImageCard[];
  /** Editorial image on the right of a text mega-menu */
  featuredImage?: string;
  featuredImageAlt?: string;
};
