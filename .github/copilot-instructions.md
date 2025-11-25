# Copilot Instructions: Web Summary AI Landing Page

## Project Overview

Marketing landing page for Web Summary AI - a privacy-first Safari extension. Next.js 16 static export deployed to Cloudflare Pages. Cyberpunk/neon aesthetic with Framer Motion animations.

## Architecture

- **Static Export**: `next.config.ts` sets `output: 'export'` for Cloudflare Pages deployment
- **Component Structure**: Page sections (`hero-section`, `features-grid`, `download-section`) + reusable UI components (`bento-card`, `neon-button`)
- **Styling**: Tailwind CSS 4 with custom neon glow effects and dark theme
- **No Backend**: Pure static site with no API routes or server-side rendering

## Key Patterns

### Animation System
All interactive components use Framer Motion with consistent patterns:
- Initial states: `opacity: 0, y: 50, scale: 0.9`
- Viewport triggers: `whileInView={{ once: true, amount: 0.3 }}`
- Easing: `[0.21, 0.47, 0.32, 0.98]` for smooth cubic-bezier
- Staggered delays: `delay={index * 0.1}` for sequential reveals

Example: `components/ui/bento-card.tsx` - hover scales, corner accents, scanline effect

### Neon/Glow Effects
Consistent across all interactive elements using Tailwind's `shadow-[...]`:
```tsx
shadow-[0_0_20px_rgba(34,211,238,0.5)] hover:shadow-[0_0_40px_rgba(34,211,238,0.8)]
```
Color variants: `cyan`, `purple`, `pink`, `yellow` - always use these for theme consistency

### Background Treatments
Every major section has layered depth:
1. Gradient orbs: `bg-cyan-500/30 blur-[100px] animate-pulse`
2. Grid overlay: `bg-[linear-gradient(...)] [mask-image:radial-gradient(...)]`
3. Backdrop blur: `backdrop-blur-xl` on cards

See `components/hero-section.tsx` for reference implementation

## Development Workflow

```bash
npm run dev          # Local dev server (port 3000)
npm run build        # Generate static export to ./out/
npm run lint         # ESLint v9
npm run deploy:cloudflare  # Build + deploy via Wrangler
```

**Important**: Changes require `npm run build` to update the `./out/` directory before deployment

## Deployment

Cloudflare Pages via Wrangler CLI - see `CLOUDFLARE_DEPLOYMENT.md` for detailed steps. Key points:
- Project name: `websummaryai`
- Build output: `./out/` directory
- Free tier: unlimited bandwidth, 500 builds/month
- Automatic HTTPS + global CDN

## Code Conventions

1. **"use client" directives**: Required for Framer Motion components (all interactive UI)
2. **Icon system**: Heroicons v2 (`@heroicons/react/24/outline`) - consistent 24px outline style
3. **Utility function**: Use `cn()` from `lib/utils.ts` to merge Tailwind classes with clsx + tailwind-merge
4. **Color system**: Primary: cyan-400, Secondary: purple-400, Accent: pink-400/yellow-400
5. **Responsive**: Mobile-first with `md:` and `lg:` breakpoints

## Component Guidelines

- **BentoCard**: Use for feature cards with `glowColor`, `delay`, and custom `span` grid classes
- **NeonButton**: CTAs with `variant` (cyan/purple/pink/yellow) and `size` (sm/md/lg)
- Always include gradient overlays and hover transitions for visual polish

## Metadata

SEO metadata in `app/layout.tsx` includes OpenGraph and Twitter cards. Update when changing page content or branding.

## iOS Project

Separate workspace folder (`ios/`) - currently empty structure. Landing page links to Safari extension but doesn't integrate code.
