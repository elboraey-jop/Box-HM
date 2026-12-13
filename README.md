# BOX & HM — Men's Sneakers Store

Mobile-first e-commerce storefront demo for **BOX & HM** (Samannoud, Gharbiya, Egypt), built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

## Features

- **Mobile-First Experience**: Floating interactive capsule bottom dock (`MobileBottomNav`), sticky mobile quick-buy bar on product pages, and optimized lightweight WebP product photography (`public/images/`).
- **Full Customer Storefront**:
  - `/` — Editorial Hero, Brand Marquee, Featured Drops, Brand Launcher & Best Sellers Ledger, Quality Standards, Order Steps, and Samannoud Branches.
  - `/shop` & `/shop/[id]` — Filterable catalog (brand shelf, category, EU sizes `40–46`, max price, sort) and full product detail view with zoom, size guide, stock indicators, and reviews.
  - `/cart`, `/checkout`, `/checkout/success` — Full cart management with promo code (`BOX10`), governorate-based Egypt shipping rates, and instant order confirmation.
  - `/track`, `/wishlist`, `/login`, `/profile`, `/about`, `/contact`, `/refund-policy`, `/privacy`, `/terms`.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deployment (Vercel)

Ready for zero-config deployment on **Vercel**:

- Framework Preset: `Next.js`
- Build Command: `npm run build`
- Install Command: `npm install`
