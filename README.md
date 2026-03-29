# Flyger Aviation Services — Coming Soon page
Premium aviation-themed coming soon landing page built with **Next.js 14 + Tailwind CSS**.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build & Deploy

```bash
# Static export (deploy to any CDN / hosting)
npm run build
# Output is in /out — upload to Netlify, Vercel, or cPanel

# Deploy to Vercel (one command)
npx vercel --prod
```

## Project Structure

```
flyger-aviation/
├── app/
│   ├── layout.tsx          # Root layout, metadata, Montserrat font
│   ├── page.tsx            # Main page (Coming Soon)
│   └── globals.css         # Tailwind base + custom animations
├── components/
│   ├── FlygerLogo.tsx      # Inline SVG silver metallic logo
│   ├── Background.tsx      # Canvas grid + twinkling star field
│   ├── LangProvider.tsx    # EN/AR language context + RTL support
│   ├── LangToggle.tsx      # Top-right language switcher button
│   ├── OrbitAnimation.tsx  # Aircraft orbit + radar pulse animation
│   ├── EmailSection.tsx    # Email subscription form
│   ├── ContactSection.tsx  # Email + Phone contact buttons
│   └── FloatingButtons.tsx # Floating WhatsApp + Email buttons
├── tailwind.config.ts      # Custom colors, keyframes, animations
├── next.config.js          # Static export config
└── package.json
```

## Features

- **Next.js 14 App Router** — Server components, static export
- **Tailwind CSS only** — No CSS-in-JS, no runtime style injection
- **`next/font`** — Montserrat loaded with zero layout shift
- **SEO optimised** — Full metadata, OpenGraph, Twitter Card
- **Aviation animations** — Aircraft orbit with radar pulses + conic glow trail
- **EN ↔ AR** — Full RTL language switch via React context
- **Fully responsive** — Mobile-first, works from 320px
- **Static export** — `output: 'export'` generates pure HTML/CSS/JS

## Customisation

### Phone number
In `components/ContactSection.tsx`, replace:
```tsx
href="tel:+000000000000"
```

### WhatsApp link
In `components/FloatingButtons.tsx`, replace:
```tsx
href="https://wa.me/YOUR_NUMBER"
```

### Brand colors
Edit `tailwind.config.ts` → `theme.extend.colors`
