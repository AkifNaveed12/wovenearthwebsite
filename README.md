# Copperz — Women's Clothing Storefront

Contemporary women's kurtis and two-piece suits.

**Current milestone:** M1 — Announcement bar, navigation, mega-menu, homepage hero.

---

## Quick start

```bash
cd copperz-storefront
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Stack

| Area | Choice |
|------|--------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion (`motion` v14) |
| Icons | Lucide React |
| Package manager | npm |

---

## Useful commands

```bash
npm run dev       # Development server
npm run build     # Production build
npm run lint      # ESLint
npm start         # Start production server (after build)
```

---

## Project structure

```
src/
├── app/           # Next.js App Router — pages and layouts
├── components/
│   ├── layout/    # Header, navigation, mega-menu, mobile drawer
│   ├── home/      # Hero section
│   └── ui/        # Button and icon-button primitives
├── config/        # Site and navigation configuration (edit here)
└── types/         # Shared TypeScript types
public/
└── images/        # Local static images
docs/              # Architecture and design documentation
```

---

## Configuration

All content editable without touching components:

- **`src/config/site.ts`** — brand name, announcement bar, hero copy
- **`src/config/navigation.ts`** — nav items, mega-menu groups

---

## Provisional items — requires client confirmation

| Item | Status |
|------|--------|
| Official logo | Pending — using text wordmark |
| Hero photography | Pending — using local SVG placeholder |
| Brand colours | Provisional warm neutrals |
| Announcement bar text | Provisional |
| Navigation subcategories | Provisional |
| "Sale" nav link | Omitted until confirmed |
| Domain and metadata | Provisional |

See `docs/03-implementation-plan.md` for full status.

---

## Next milestone

M2: Homepage content sections — featured categories, new arrivals, campaign editorial blocks.
