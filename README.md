# Mohammed Niyas NF — Portfolio ("Paper & Ink")

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · GSAP 3 (ScrollTrigger, SplitText) · Lenis.

**All text lives in [`data/content.ts`](data/content.ts)**, so you can edit the site without touching components.

## Run it locally

Requires Node.js 18.18 or newer (20 LTS or 22 recommended).

```bash
npm install
npm run dev          # http://localhost:3000
```

Production check: `npm run build && npm start`. Type check only: `npm run typecheck`.

> Fonts (Archivo and Geist Mono) come from Google Fonts through `next/font` and are downloaded
> **at build time**, so the build machine needs internet access. Vercel and a normal laptop have it.

## Before you publish

1. **CV**: put your PDF at `public/cv/Mohammed_Niyas_NF_CV.pdf`. The nav, the hero, the menu and
   the contact section all link to it.
2. **Custom domain** (optional): in Vercel, set `NEXT_PUBLIC_SITE_URL=https://your-domain`. It's used
   for canonical URLs, Open Graph, `robots.txt` and `sitemap.xml`. Without it, the Vercel URL is used.

## Deploy to Vercel

**GitHub + dashboard**

```bash
git init && git add . && git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/Blur141/portfolio.git   # create the empty repo first
git push -u origin main
```

Then open <https://vercel.com/new>, import the repo and click **Deploy**. No settings are needed.

**Or the Vercel CLI:** `npx vercel` (preview), then `npx vercel --prod`.

---

## Structure

```
app/          layout (fonts, SEO, inline motion-tier script) · page · globals.css · OG image · icon · robots · sitemap
components/
  providers/  AppProvider: motion tier, Lenis smooth scroll, scrollTo, scroll lock
  layout/     Header: top bar, floating pill, full-screen menu
  sections/   Hero · Marquee · About · Skills · Experience · Project · Certifications · Education · Contact (+ footer)
  ui/         Roll (letter-roll links) · Clock (live Dubai time) · SectionHead
hooks/        useReveal (heading mask reveals + fade-ups) · useLoopVisibility (pause off-screen)
lib/          gsap.ts (plugin registration) · tier.ts (motion tiers) · site-url.ts
data/         content.ts  ← all editable content
public/cv/    put your CV PDF here
```

## Design & motion

- **Look**: grainy off-white paper, near-black ink, full-width dark bands (the marquee, the ORION
  project and the contact/footer section) and one signal-orange accent for status dots. Type is
  Archivo, using its width axis for the expanded display cut, with Geist Mono for labels.
- **Hero**: the giant "LINUX / ENGINEER" letters rise out of a mask, and the size is calculated so
  the words always fit the screen. The hairline row underneath holds the role, tagline, live status
  and Dubai clock.
- **About**: the words darken from grey to ink as you scroll through the paragraph.
- **Headings**: each section heading reveals line by line from a mask.
- **Lists**: skills, experience, certifications and education are hairline rows with a hover shift.
- **Marquee**: two rows moving in opposite directions, slowing on hover.
- **ORION IDS**: an animated network illustration (labelled as an illustration, not live data).
- **Navigation**: links use a letter-roll hover. A floating black pill appears after the hero and
  opens a full-screen menu, which traps focus and closes with Esc.
- **Footer**: a giant "NIYAS NF" wordmark rises in as you reach the bottom.

**Motion tiers** are picked before first paint (`lib/tier.ts`):

- **full** (capable desktop): everything above, plus Lenis smooth scrolling.
- **lite** (touch, phone width, ≤4 CPU cores or Save-Data): cheaper motion. The hero uses a
  CSS-only rise, so it paints instantly.
- **minimal** (`prefers-reduced-motion`): no motion at all.

Loops pause off-screen. Every GSAP animation lives in `useGSAP`, so it's cleaned up automatically.
Animation setup runs after hydration so it never slows the first load. If JavaScript fails,
nothing stays hidden.

## Editing tips

- Colours are CSS variables at the top of `app/globals.css`, exposed to Tailwind as `bg-paper`,
  `text-ink`, `text-muted`, `bg-accent`, …
- The hero words are `site.heroLines`, and the footer wordmark is `site.wordmark`. Both resize
  automatically to fit.
- To add a section, give it an `id` and add the same `id` to `navItems`.
