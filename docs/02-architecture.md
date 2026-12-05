# 02 — Architecture

## Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js App Router | 16 |
| Language | TypeScript | ~5 |
| Styling | Tailwind CSS | v4 (CSS-first config) |
| Animation | Framer Motion (`motion`) | 14 |
| Icons | Lucide React | latest |
| Fonts | `next/font/google` (Inter) | — |
| Images | `next/image` | — |
| Package manager | npm | 10 |

## Directory layout

```
src/
├── app/
│   ├── layout.tsx          Root layout — SiteHeader, font, global CSS
│   ├── page.tsx            Homepage — renders HeroSection
│   └── globals.css         Design tokens (CSS custom properties) + Tailwind import
│
├── components/
│   ├── layout/
│   │   ├── announcement-bar.tsx   Slim top bar with configurable message
│   │   ├── site-header.tsx        Sticky header wrapper
│   │   ├── desktop-navigation.tsx Logo, nav links, utility icons, mega-menu trigger
│   │   ├── mega-menu.tsx          Animated mega-menu panel (data-driven)
│   │   └── mobile-navigation.tsx  Hamburger + slide-in drawer + accordion
│   ├── home/
│   │   └── hero-section.tsx       Full-width hero image + text overlay
│   └── ui/
│       ├── button.tsx             Polymorphic button (<button> or <Link>)
│       └── icon-button.tsx        Icon-only control with accessible label
│
├── config/
│   ├── site.ts             Site name, announcement text, hero copy
│   └── navigation.ts       Nav items and mega-menu group data
│
└── types/
    └── navigation.ts       NavigationItem, NavGroup, NavLinkItem types
```

## Key architectural decisions

### Configuration-first content
All user-visible copy and navigation structure lives in `src/config/`.
Components receive config as props or import it; they do not contain
hardcoded business copy.

### CSS custom properties for design tokens
Design tokens are plain CSS custom properties in `globals.css`, not
Tailwind utility values. This makes them trivially replaceable without
touching components, and readable by any CSS consumer.

### Tailwind v4 (CSS-first)
The project uses Tailwind v4's `@import "tailwindcss"` and `@theme inline`
CSS-based configuration instead of `tailwind.config.js`. Utility classes
are used directly in JSX for layout; CSS custom properties are used for
colour and spacing tokens.

### No dark mode
Dark mode is explicitly not implemented for the fashion ecommerce use case.
The design is intentionally light/neutral to let photography lead.

### "use client" boundary
Interactive components (mega-menu hover state, mobile drawer) are Client
Components. Static/server-renderable components (announcement bar,
hero image, page shell) are Server Components. This keeps the interactive
boundary minimal.

### Demo-only utility icons
Search, account, wishlist, and bag icons are rendered with `demoOnly={true}`
to prevent misrepresenting unimplemented functionality. They render as
`aria-disabled` controls with descriptive titles.

## Extension principles

- Add feature folders (`products/`, `cart/`, etc.) only when those
  features begin implementation.
- Navigation data grows by editing `src/config/navigation.ts`.
- Design tokens are replaced by editing CSS custom properties in
  `src/app/globals.css`.
- Official logo replaces the text wordmark by swapping the `<Link>` in
  `desktop-navigation.tsx` and `mobile-navigation.tsx` for a Next.js
  `<Image>` with the logo file.
