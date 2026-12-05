# 01 — Design Direction

> PROVISIONAL: These are initial recommendations derived from reference
> analysis and the project brief. They must be confirmed and refined once
> official brand assets, logo, and colour palette are supplied.

## Reference observations (Khaadi homepage/navigation screenshots)

- Slim announcement strip above a compact white navigation bar.
- Brand mark at left; primary links in a horizontal central arrangement;
  compact utility icons at right.
- Mega-menu panels: white, text-first, organized into clear link columns,
  with large editorial photography on the right where available.
- Generous whitespace; restrained 1px borders; near-black text.
- Fashion photography is the primary source of colour and visual weight.
- Interface surfaces are intentionally quiet to let the clothing lead.

## Palette (provisional)

| Token | Value | Use |
|-------|-------|-----|
| `--color-background` | `#FFFFFF` | Main page surface |
| `--color-surface-muted` | `#F7F7F5` | Off-white panel / hover |
| `--color-surface-subtle` | `#F1F1EE` | Deeper neutral section |
| `--color-text-primary` | `#171717` | Navigation, headings |
| `--color-text-secondary` | `#686868` | Supporting copy, labels |
| `--color-border-subtle` | `#E7E7E3` | Dividers, outlines |
| `--color-accent` | `#8B6F5A` | Provisional warm accent — confirm with client |
| Announcement bg | `#E8D9D9` | Provisional — confirm with client |

Defined in `src/app/globals.css`. All tokens are CSS custom properties and
are straightforward to replace once official brand colours are delivered.

## Typography

- **Interface and body:** Inter (Google Fonts, variable — `--font-inter`)
- **Sizes:** announcement 12px, nav 13.5px, hero heading 32–56px responsive
- **Editorial serif:** reserved — do not add without client approval

## Spacing and shape

- 4px/8px increment spacing scale (Tailwind defaults)
- Header height: 64px (`--header-height`)
- Announcement bar: 36px (`--announcement-height`)
- Content max width: 1440px (`--content-max-width`)
- Responsive horizontal padding: `clamp(1rem, 4vw, 3rem)`
- CTA: solid dark button, uppercase micro-text, no heavy rounding

## Responsive breakpoints

| Label | Approx width | Notes |
|-------|-------------|-------|
| Mobile | ≤ 768px | Hamburger + drawer |
| Tablet | 768–1024px | Drawer still used (lg breakpoint = 1024px) |
| Desktop | ≥ 1024px | Full mega-menu navigation |
| Wide | 1440px+ | Capped at content max width |

## Motion principles

- Durations: 150–450ms; prefer shorter for interactions
- Easing: smooth `easeOut` / custom cubic-bezier
- Mega-menu: `opacity` + `translateY(-6px)` → `0` on appear
- Hero text: staggered `opacity` + `translateY(16px)` → `0`
- Mobile drawer: `translateX(100%)` → `0` slide in
- `prefers-reduced-motion`: disable translate transforms; keep opacity fade
- No scroll-jacking, looping animations, or large-movement entrances
