# Session Handoff

**Project:** Wovenearth storefront  
**Repo:** `D:\copperz\copperz-storefront` · branch: `main`  
**Live URL:** https://wovenearth-delta.vercel.app  
**Deploy:** `vercel deploy --prod` from project root (CLI already authenticated)

---

## Current product lineup

| ID | Name | Slug | Card image | Sizes |
|----|------|------|------------|-------|
| p1 | Deep Green & Pink Embroidered 2-Piece | `deep-green-pink-embroidered-2piece` | `/images/deepgreen/image (6).png` | M |
| p2 | Sage & Red Embroidered 2-Piece | `sage-red-embroidered-2piece` | `amendment-images/sage-and-red-new-images/new-product-image.png` | — |
| p3 | Royal Blue Embroidered 2-Piece | `royal-blue-embroidered-2piece` | `amendment-images/non-hanger-images/image (1).png` | M, L, XL |
| p4 | Dark Blue Embroidered 3-Piece | `dark-blue-embroidered-3piece` | `amendment-images/dark-blue-addition/product-card-image.png` | M, L, XL |
| p5 | Deep Brown Embroidered 3-Piece | `deep-brown-embroidered-3piece` | `amendment-images/non-hanger-images/image (2).png` | S, M, L, XL |

---

## Key decisions made

- **Free delivery rule:** 2+ suits in cart (qty-based) → free. No Rs. 3,000 threshold anywhere.
- **Delivery timeframe:** 5–7 days Pakistan-wide; 1–2 days Lahore.
- **Checkout flow:** WhatsApp-based. Customer picks Easypaisa / JazzCash / SadaPay / NayaPay / Bank, pays, then sends screenshot in WhatsApp.
- **WhatsApp number:** `923140651201` (in `src/config/site.ts`).
- **Payment accounts:** Still placeholder in `src/config/site.ts` — client must supply real account numbers before launch.

---

## SEO / production files

| File | Location | Notes |
|------|----------|-------|
| Sitemap | `src/app/sitemap.ts` | Auto-generates from `products` array |
| Robots | `src/app/robots.ts` | Disallows `/cart`, `/checkout`, `/api/` |
| LLMs | `public/llms.txt` | Manual — update when products change |
| Metadata | `src/app/layout.tsx` | OG image = first hero slide |
| Favicon | `src/app/icon.png` + `public/favicon.ico` | Logo-based |

---

## Amendment images (all in `public/images/amendment-images/`)

```
Deepgreen-amendment.png          → editorial grid col 1
Darkblue-amendment.png           → editorial grid col 2
bottlegreen-amendment.png        → editorial grid col 3
darkblue-heroaddon.png           → hero slide 5
bottlegreen-2gridsection-amendment.png  → editorial Row 3 left
navyblue-2gridsection-amendment.png     → editorial Row 3 right
non-hanger-images/image.png .. image (4).png → new arrivals + nav dropdown
dark-blue-addition/                      → p4 gallery
sage-and-red-new-images/                 → p2 gallery
```

---

## Known remaining items

- **Payment account numbers** in `src/config/site.ts` are placeholders — replace with real Easypaisa/JazzCash/SadaPay/NayaPay/Bank details before launch.
- **Vercel Deployment Protection** is ON — toggle off in Vercel dashboard for public access.
- **p3 (Royal Blue) and p5 (Deep Brown)** card images are non-hanger images assigned by order. Verify visually; swap in `src/data/products.ts` if needed.
- **p2 (Sage & Red)** has no sizes set — add `sizes: [...]` in `src/data/products.ts` once confirmed.
- No dedicated `/contact`, `/faqs`, `/returns`, `/size-guide`, or `/about` pages exist — footer links to WhatsApp for contact.
