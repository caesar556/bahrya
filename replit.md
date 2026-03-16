# Bahrya — Next.js App

## Overview
A Next.js 16 application for **بحرية (Bahrya)**, a premium Saudi seafood restaurant chain with 45+ years of experience and 18+ branches. The site is fully RTL (Arabic), animation-rich, and SEO-optimized.

## Stack
- **Framework**: Next.js 16 (App Router)
- **UI**: React 19 + Tailwind CSS v4
- **Language**: TypeScript
- **Package Manager**: pnpm
- **Animations**: GSAP (scroll-triggered) + Lottie (contact section, lazy-loaded)
- **Carousel**: Embla Carousel with Autoplay
- **Icons**: Lucide React
- **Fonts**: Cairo (body), Amiri (headings) — both loaded with `display: swap`

## Running the App
The app runs via the "Start application" workflow using:
```
pnpm run dev
```
This starts the Next.js dev server on port 5000 (required for Replit's webview).

## Project Structure
- `app/` — Next.js App Router pages and layouts
  - `layout.tsx` — Global layout with comprehensive metadata (OG, Twitter, JSON-LD)
  - `page.tsx` — Home page, below-fold sections are dynamically imported
  - `robots.ts` — Robots.txt file (auto-generated)
  - `sitemap.ts` — Sitemap (auto-generated)
- `components/Landing/` — Section components (Hero, About, Menu, Gallery, Branches, Contact)
  - `menu/` — MenuSection sub-components
  - `gallery/` — GallerySection sub-components
  - `contact/` — ContactSection sub-components
- `components/JsonLd.tsx` — Restaurant JSON-LD structured data
- `animations/` — GSAP animation logic per section
- `constants/constant.ts` — Centralized data (slides, navLinks, contactItems, etc.)
- `public/` — Static assets
  - `hero-bg.jpg`, `gallery1.jpg`, `about-bg.jpg` — Optimized images
  - `noise.svg` — Local noise texture (no external dependency)
  - `animation/Chef cooking fish.json` — Lottie animation (lazy-loaded)
- `next.config.ts` — Next.js configuration with image optimization & security headers

## Fonts
- **Cairo** — Body text, UI elements (font-cairo)
- **Amiri** — Headings and titles (font-amiri)

## Theme
- Primary accent: sky-400/sky-500 (blue oceanic)
- RTL Arabic layout throughout
- Wave SVG transitions between sections

## Performance Optimizations
- Hero background image preloaded via `<link rel="preload">`
- Lottie animation dynamically imported (not in initial JS bundle)
- Below-fold sections use `next/dynamic` for code splitting
- Images served in AVIF/WebP format via Next.js image optimization
- Static assets have 1-year cache headers
- External noise.svg texture moved to local `/public/noise.svg`
- Removed unused `branches-bg.jpg` (835KB)
- Fonts loaded with `display: swap` to prevent FOIT

## SEO
- Full metadata: title, description, keywords, canonical, robots
- Open Graph (og:title, og:description, og:image, og:locale)
- Twitter Card (summary_large_image)
- JSON-LD structured data: Restaurant, WebSite, Organization schemas
- `robots.ts` and `sitemap.ts` via Next.js App Router conventions
- `viewport` exported separately per Next.js 16 best practices

## Replit Configuration
- Dev server runs on `0.0.0.0:5000` for Replit preview compatibility
- `allowedDevOrigins` configured for Replit's preview proxy
- Package manager: pnpm (lockfile: `pnpm-lock.yaml`)
