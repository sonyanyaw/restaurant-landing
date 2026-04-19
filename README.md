# FORÊT — Restaurant Landing Page

A production-ready restaurant/café landing page built with **Next.js 16**, **Tailwind CSS v4**, and **TypeScript**.

## Features

- **Hero** — Full-viewport photo, staggered entrance animations, CTA buttons
- **Marquee** — Infinite scrolling tagline strip  
- **About** — Overlapping image composition with stats
- **Menu** — 5-tab interactive menu (Breakfast, Lunch, Dinner, Drinks, Desserts)
- **Gallery** — Asymmetric editorial photo grid
- **Hours** — Opening hours strip
- **Booking** — Table reservation form with full validation + success state
- **Map** — Google Maps embed
- **Footer** — Full footer with nav links and socials
- Mobile-perfect responsive layout
- Sticky navbar with scroll transition + hamburger menu
- Scroll-triggered fade-up reveal animations

## Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy on Vercel

```bash
npx vercel --prod
```

Or push to GitHub and import at [vercel.com/new](https://vercel.com/new).

## Customisation

- **Menu data** → `data/menu.ts`
- **Colours** → `app/globals.css` (CSS variables in `:root`)
- **Images** → replace Unsplash URLs in each component
- **Map** → replace the `src` in `components/MapEmbed.tsx` with your Google Maps embed URL
- **Contact info** → `components/Booking.tsx` and `components/Footer.tsx`
