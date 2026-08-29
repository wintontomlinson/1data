## Project Summary

**1Data** is an enterprise cloud infrastructure product. This repository holds its marketing site:
a static Next.js App Router app covering the landing page, pricing, docs overview, contact/demo
request, and company pages.

## Repository Layout

- **Repo root** — the live 1Data marketing site (Next.js 14 App Router). This is what Vercel builds
  and deploys to `1data.vercel.app`. Vercel's Root Directory setting must stay at the repo root.
- **`legacy/`** — the previous "Beam Server" Vite + React SPA (Supabase auth, customer portal,
  admin dashboards). Retained for reference and for porting the portal/admin surfaces. It is **not**
  built or deployed. See `legacy/AGENTS.md` for its own conventions.

Do not add Next.js routes or components inside `legacy/`, and do not import from `legacy/` in root
app code. `legacy/` is excluded from the root `tsconfig.json`.

## Tech Stack (root site)

- **Framework**: Next.js 14 (App Router), React 18, TypeScript (strict)
- **Styling**: Tailwind CSS 3 with a custom theme in `tailwind.config.ts`
- **Fonts**: Inter (`--font-sans`) and JetBrains Mono (`--font-mono`) via `next/font/google`
- **Hosting**: Vercel

**Runtime dependencies are `next`, `react`, and `react-dom` only.** Do not add client-side
libraries without a strong reason — icons are hand-rolled SVGs in `components/icons.tsx` and the
`cn()` class joiner lives in `lib/utils.ts`.

## Architecture

- `app/` — routes, root layout, `globals.css`, `robots.ts`, `sitemap.ts`
- `components/ui/` — design-system primitives: `Button`, `Card`, `Section`, `Container`, `FormField`
- `components/home/`, `components/pricing/`, `components/docs/`, `components/contact/` — page sections
- `components/` (top level) — shared: `Navbar`, `Footer`, `Logo`, `PricingCard`, `Testimonial`, `Faq`
- `lib/site.ts` — site config, nav, shared CTA hrefs
- `lib/content.ts` — all marketing copy (features, plans, FAQs, testimonials, metrics)
- `lib/docs.ts` — docs sections as structured blocks

## Conventions

- **Content lives in `lib/`, not in components.** Change copy by editing `lib/content.ts`,
  `lib/site.ts`, or `lib/docs.ts`.
- **Server Components by default.** Add `'use client'` only where interactivity requires it
  (currently: `Navbar`, `BillingToggle`, `PricingPlans`, `DocsExplorer`, `ContactForm`, `SignupForm`).
- **Keep every route statically prerenderable.** Avoid `useSearchParams`, dynamic functions, and
  request-time data. Read `window.location` in an effect if you need query params.
- **No comments in code** unless the reasoning is non-obvious; explain *why*, never *what*.
- **Semantic HTML + accessibility are non-negotiable**: real landmarks, labelled form controls with
  `aria-invalid`/`aria-describedby`, and the shared `:focus-visible` treatment from `globals.css`.
- **Design system**: single `brand` accent, `ink`/`line`/`surface` neutrals, `Section` + `Container`
  for layout rhythm. Don't introduce one-off colors or spacing scales.

## Security

- `next.config.js` sets CSP, HSTS, `Referrer-Policy`, `X-Content-Type-Options`, `X-Frame-Options`,
  `Permissions-Policy`, and COOP on all routes. Adding a third-party script means updating the CSP.
- **Never commit secrets.** `.env` and `.env.*` are gitignored; document new variables in
  `.env.example` instead.

## Verification

Before opening a PR, all three must pass:

```
npm run typecheck
npm run lint
npm run build
```

The build must report every route as `○ (Static)`.
