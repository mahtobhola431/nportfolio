# Bhola Mahto — Premium Portfolio

Production-grade Next.js 15 portfolio with premium animations and dark futuristic UI.

## Tech Stack
- **Next.js 15** (App Router) + TypeScript
- **Framer Motion** — animations & transitions
- **Tailwind CSS** — styling
- **Lucide React** — icons

## Quick Start

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Deployment to Vercel

```bash
npm i -g vercel
vercel --prod
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) for automatic deploys.

## Structure

```
app/
├── components/
│   ├── layout/     Navbar, Footer
│   ├── sections/   Hero, About, Experience, Skills, Projects, Achievements, Contact
│   └── ui/         CustomCursor, ScrollProgress, PageLoader, SectionHeading
├── lib/
│   ├── data.ts     All portfolio content — edit this!
│   └── utils.ts    Utilities
├── globals.css     Design tokens + animations
├── layout.tsx      Root layout + SEO metadata
└── page.tsx        Main page composition
```

## Customization

All content lives in `app/lib/data.ts` — update personal info, projects, skills, and experience there.

## Features
- ✅ Custom animated cursor
- ✅ Scroll progress indicator  
- ✅ Page loader with progress
- ✅ Typewriter title animation
- ✅ Floating tech icons in hero
- ✅ Parallax mouse movement
- ✅ Animated skill bars
- ✅ Interactive project cards
- ✅ Expandable experience timeline
- ✅ Contact form with validation
- ✅ Glassmorphism + neon glow
- ✅ SEO optimized (OpenGraph, JSON-LD)
- ✅ Fully responsive mobile-first
- ✅ Google Fonts (Syne + DM Mono)
