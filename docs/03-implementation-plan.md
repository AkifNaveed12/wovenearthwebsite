# 03 — Implementation Plan

## Milestone 1 — Navigation and hero (current)

### Scope

- [x] Slim announcement bar
- [x] Sticky site header
- [x] Desktop navigation (logo, links, utility icons)
- [x] Configurable mega-menu (Kurtis, 2-Piece Suits)
- [x] Mobile navigation drawer with accordion
- [x] Homepage hero section
- [x] Entrance and interaction animations
- [x] `prefers-reduced-motion` support
- [x] Design token system (CSS custom properties)
- [x] Documentation

### Out of scope (M1)

- Product listing and detail pages
- Cart, checkout, payment
- Authentication
- CMS / content management
- Backend APIs and database
- Footer full navigation
- Homepage content sections (categories, bestsellers, editorial)

### Provisional items requiring client confirmation

| Item | Pending decision |
|------|-----------------|
| Logo | Official SVG/PNG file |
| Hero image | Approved campaign photography |
| Announcement text | Exact brand copy |
| Navigation subcategories | Confirmed product taxonomy |
| "Sale" link | Whether it will be used |
| Accent colour `#8B6F5A` | Brand colour sign-off |
| Announcement bar colour | Brand colour sign-off |
| Brand copy (hero) | Approved marketing text |

### Editorial images in mega-menu

The mega-menu has a slot for a right-side editorial image (`featuredImage`
on `NavigationItem`). No images are set yet; slot is reserved. Add an
approved image path in `src/config/navigation.ts` when assets are ready.

---

## Milestone 2 (planned)

Homepage content sections:
- Featured category blocks
- New arrivals row
- Campaign / story editorial section
- Full site footer

---

## Milestone 3 (planned)

Collection listing pages:
- Filter sidebar / sheet
- Product card grid
- Pagination / infinite load

---

## Milestone 4+ (planned)

Product detail, cart, checkout, authentication, admin, commerce backend.
Order of these milestones to be confirmed after client requirements review.

---

## Acceptance criteria — M1

- [ ] Dev server starts (`npm run dev`)
- [ ] No ESLint errors (`npm run lint`)
- [ ] Production build succeeds (`npm run build`)
- [ ] No horizontal overflow at 390px, 768px, 1024px, 1440px
- [ ] Mega-menu opens/closes without flicker
- [ ] Keyboard Escape closes mega-menu and mobile drawer
- [ ] Mobile drawer slides in/out; background scroll locked while open
- [ ] Hero image loads and crops appropriately at all breakpoints
- [ ] Reduced-motion: transitions disabled, content still appears
- [ ] No browser console errors
- [ ] All provisional items documented and labelled
