# 1Data — Enterprise Cloud Infrastructure

Marketing site built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**,
deployed on **Vercel** at [1data.vercel.app](https://1data.vercel.app).

This app lives at the **repository root**, which is what Vercel builds. The previous "Beam Server"
Vite SPA (Supabase auth, customer portal, admin dashboards) is preserved under
[`legacy/`](./legacy) for reference — it is not built or deployed.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
npm run lint       # next lint
```

## Routes

| Route      | File                    | Notes                                                     |
| ---------- | ----------------------- | --------------------------------------------------------- |
| `/`        | `app/page.tsx`          | Hero, value prop, features, how it works, metrics, testimonials, pricing preview, FAQ, final CTA |
| `/pricing` | `app/pricing/page.tsx`  | Three tiers, monthly/yearly toggle, comparison table, billing FAQ |
| `/docs`    | `app/docs/page.tsx`     | Section list + preview pane, deep-linkable (`/docs#security`) |
| `/contact` | `app/contact/page.tsx`  | Validated demo request form with confirmation state       |
| `/company` | `app/company/page.tsx`  | About, principles, changelog, careers (target of the `Company` nav link) |
| 404        | `app/not-found.tsx`     | Branded not-found page                                    |

`app/robots.ts` and `app/sitemap.ts` generate `/robots.txt` and `/sitemap.xml`.

## Structure

```
app/            routes, layout, global CSS, robots + sitemap
components/     ui/ primitives (Button, Card, Section, Container, FormField)
                home/, pricing/, docs/, contact/ page sections
                shared: Navbar, Footer, Logo, PricingCard, Testimonial, Faq, LogoCloud
lib/            site config, marketing copy, docs content, cn() helper
public/         hero illustration, OG/Twitter cards, icons
legacy/         previous Vite SPA — not built, not deployed
```

All copy lives in `lib/site.ts`, `lib/content.ts`, and `lib/docs.ts` — edit those to change the
site without touching components.

## Configuration

- **Domain / SEO** — set `siteConfig.url` in `lib/site.ts`. It drives `metadataBase`, canonicals,
  `robots.txt`, and `sitemap.xml`.
- **Accent colour** — the `brand` palette in `tailwind.config.ts` is the single accent.
- **Security headers** — `next.config.js` sets CSP, HSTS, `Referrer-Policy`,
  `X-Content-Type-Options`, `X-Frame-Options`, `Permissions-Policy`, and COOP on all routes.
  `'unsafe-eval'` is only added in development (React Refresh needs it).

## Notes / intentional stubs

- The contact form and the inline email capture validate on the client and then show a confirmation
  state. There is no backend — replace the `handleSubmit` bodies in
  `components/contact/ContactForm.tsx` and `components/SignupForm.tsx` with a server action or API
  route.
- The monthly/yearly toggle is presentation only; no billing provider is wired up.
- Customer logos and testimonials are realistic placeholders.

## Dependencies

Runtime dependencies are `next`, `react`, and `react-dom` only. Icons are hand-rolled SVGs in
`components/icons.tsx`, and `cn()` in `lib/utils.ts` replaces `clsx`, so there is no third-party JS
in the client bundle.


## Deployment

Vercel auto-detects Next.js at the repository root — no `vercel.json` needed. Keep the project's
**Root Directory** setting empty (the repo root); pointing it at a subdirectory will build the wrong
app.

## Environment variables

The marketing site needs **none**. The legacy app's variables are documented in
[`.env.example`](./.env.example); copy it to `legacy/.env` to run that app locally.

`.env` and `.env.*` are gitignored. Never commit a populated env file.


### Why `vercel.json` exists

This project was originally created from the Vite app that now lives in `legacy/`, so Vercel's
dashboard settings were auto-detected as **Bun + Vite** (the old repo root contained `bun.lockb`).
Those settings are wrong now that the root is a Next.js app, and they caused preview builds to fail.

`vercel.json` pins `framework`, `installCommand`, and `buildCommand`, which take precedence over the
dashboard. Keep it, or clear the overrides in **Settings → Build & Development Settings** and delete
the file — but don't do neither.
