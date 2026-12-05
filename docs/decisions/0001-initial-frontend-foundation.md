# ADR 0001 — Initial Frontend Foundation

**Date:** 2026-11-24
**Status:** Accepted

---

## Context

The Copperz project requires a production-capable frontend foundation for
a women's clothing ecommerce brand. This is the first milestone: a
polished navigation and hero that can be demonstrated to the client.

## Decisions

### Next.js App Router

**Chosen:** Next.js 16 with App Router.

Provides server-side rendering, image optimisation, font loading, and a
clear path to adding commerce routes, API routes, and server actions
in future milestones. The App Router model makes Server/Client Component
boundaries explicit, which keeps interactive JavaScript minimal.

### Tailwind CSS v4 (CSS-first)

**Chosen:** Tailwind v4 with `@import "tailwindcss"`.

v4's CSS-first configuration is simpler for a design-token-centric
approach. Tokens live in CSS custom properties (`globals.css`), making
them easy to override or hand off to a designer. Utility classes handle
layout and spacing in JSX without a separate config file.

### Framer Motion (`motion` package)

**Chosen:** `motion` v14 (the current Framer Motion package name).

Provides declarative, composable animations for the mega-menu
(AnimatePresence) and hero entrance. `useReducedMotion` hook ensures
accessibility compliance without custom polling code.

### No component library

**Chosen:** Hand-built components with Tailwind.

A fashion brand requires precise visual control. Component libraries
(shadcn, MUI, Chakra, etc.) impose visual opinions that require extensive
overriding. The component count in M1 is small enough to build from scratch
with no meaningful productivity loss.

### No separate backend

**Chosen:** No Express or separate API server in M1.

There is no backend requirement in M1. Next.js API routes and server
actions can supply any needed server capability when features require it.
Adding a separate server without a concrete requirement would create
unnecessary complexity and infrastructure.

### Configuration-first content

**Chosen:** All copy and navigation data in `src/config/`.

Keeps components stable while content evolves. Clients and content
editors can eventually be pointed to these files without touching JSX.

## Alternatives considered

| Alternative | Rejected reason |
|-------------|-----------------|
| Vite + React SPA | No SSR/image opt; routing must be added manually |
| Remix | Less ecosystem momentum for ecommerce at this scale |
| shadcn/ui | Imposes Radix and styled defaults; overkill for M1 |
| Zustand for nav state | React `useState` sufficient for M1 scope |
| Turbopack (dev) | Disabled in scaffold due to CSS v4 config complexity |

## Consequences

- Design tokens must be replaced once official brand assets arrive.
- Utility icons are demo-only until their feature pages are built.
- Hero photography slot is reserved; placeholder clearly documented.
- The backend architecture decision is deferred to a later milestone
  when commerce requirements are confirmed.
