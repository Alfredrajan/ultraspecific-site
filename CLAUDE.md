# CLAUDE.md — Ultraspecific Agency Landing Page

## Project Overview

Build a single-page, high-polish landing page for **Ultraspecific** — an AI agency that builds custom software solutions, automated workflows, and digital systems for businesses and individuals. The site must feel like Apple meets Notion: clean, minimal, modern, bold. Black-and-white dominant with hints of saturated color as accents. Every pixel should communicate precision, technical confidence, and sophistication.

**Founder:** Milo (Ryal Alfred) — strong technical generalist with deep expertise across macOS systems, algorithmic trading environments, 3D/video production pipelines, and digital privacy/OpSec. Not from a traditional technical background — the superpower is translating complex technical setups into real, measurable business outcomes.

**Agency tagline:** *Hyper-specific solutions for specific problems.*

**Booking link:** (add Calendly link here)

---

## Tech Stack

- Next.js 15 + TypeScript
- Tailwind CSS
- Framer Motion (every scroll animation, micro-interaction, stagger timing)
- Deployed to Vercel

---

## Design Philosophy

- Apple whitespace + Notion restraint
- Alternating dark/light sections
- Typography-led — no stock photos
- Direct, confident, specific, human copy — anti-buzzword, real numbers
- 60fps animations, perfect Lighthouse score, no layout shifts
- Desktop-first with mobile/tablet responsive breakpoints
- Pixel-perfect at every size

### Color Palette
- Background (dark): `#0A0A0A`
- Background (light): `#F5F5F5`
- Text (primary): `#FFFFFF` / `#0A0A0A`
- Accent: `#6366F1` (indigo) — used sparingly on CTAs, highlights
- Muted: `#888888`

### Typography
- Headings: Inter or Geist — bold, tight letter-spacing
- Body: Inter — 16px, relaxed line-height
- Mono accents: `font-mono` for technical terms

---

## Sections (in order)

### 1. Nav
- Logo: "Ultraspecific" wordmark (bold, monospace feel)
- Links: Services, How It Works, About, Book a Call
- CTA button: "Book a Strategy Call" — accent color
- Sticky, blur backdrop on scroll

### 2. Hero
- Headline: "We build what others can't spec."
- Subheadline: "Ultraspecific builds custom AI software, automated workflows, and digital systems — hyper-tailored to your exact problem."
- Two CTAs: "Book a Strategy Call" (primary) + "See Our Work" (ghost)
- Background: dark, subtle grid or noise texture
- Scroll-triggered fade-in with stagger

### 3. Metrics Bar
- "5+ systems built" | "3 domains of deep expertise" | "Zero fluff, all output"
- Light section, horizontal scroll on mobile
- Counter animation on scroll into view

### 4. What We Do (Services — 4 cards)
1. **Systems Audit & Optimisation** — Full diagnostic of your digital setup: apps, workflows, overhead. We remove what's slowing you down and rebuild it lean.
2. **Workflow Architecture & Tool Integration** — We design and connect your tools from scratch. Notion, APIs, automations, AI layers — all wired together.
3. **Technical Due Diligence & Research** — Deep-dive research reports, tool audits, and comparison decks. Know exactly what to build before you spend a dollar.
4. **Digital Operations Consulting** — Ongoing strategic and operational support for founders who need a technical co-thinker, not just an executor.
- Dark section, card grid with hover lift animation

### 5. Case Studies (2 featured)
1. **macOS System Audit & Optimization** — Diagnosed and cleaned a full macOS system: LaunchAgents, legacy npm/pip installs, Application Support overhead. Result: reduced system overhead, removed legacy agent exposure, restored peak performance.
2. **Algorithmic Trading Environment Build** — Integrated MetaTrader 5 + TradingView setup with charting, order execution, and signal monitoring into a single workflow. Result: seamless signal-to-execution environment.
- Alternating layout (image/text swap), light section

### 6. How It Works (4 steps)
1. **Book a Strategy Call** — 30 minutes. You explain the problem. We ask the right questions.
2. **Spec & Scope** — We map out exactly what needs to be built, integrated, or fixed. No surprises.
3. **Build & Deliver** — We execute. Fast, precise, documented.
4. **Ongoing Support** — Optional retainer to maintain, iterate, and expand.
- Dark section, horizontal timeline with motion

### 7. Testimonials (3 quotes)
*(Placeholder — replace with real client quotes)*
- "Milo fixed in 2 hours what I'd been stuck on for weeks." — Early client
- "The system he built basically runs itself now." — Workflow client
- "Nobody else could figure out what was wrong. He diagnosed it immediately." — Tech audit client
- Light section, card carousel with scroll snap

### 8. About / Founder
- Headline: "Built by someone who actually uses this stuff."
- Body: "Milo isn't a consultant who delegates. He's a technical generalist who has built algorithmic trading environments, 3D production pipelines, and privacy-first digital setups — for himself, and for others. The gap between what most agencies promise and what they deliver is where Ultraspecific lives."
- Dark section, founder photo placeholder + credential list

### 9. Final CTA
- Headline: "Got a specific problem? We've got a specific answer."
- CTA: "Book a Strategy Call"
- Dark, full-width, centered

### 10. Footer
- Logo, nav links, © 2026 Ultraspecific
- Light section

---

## Animation Spec

- Hero: fade-up with 0.1s stagger between headline, subhead, CTAs
- Metrics: count-up animation on scroll enter
- Service cards: scale(1.02) + shadow on hover, 200ms ease
- Case studies: slide-in from alternating sides
- How It Works steps: sequential fade-in as user scrolls
- Testimonials: horizontal scroll snap with arrow nav
- All scroll animations: use Framer Motion `whileInView` with `once: true`
- Performance: no animation runs until element is in viewport

---

## File Structure

```
src/
  app/
    page.tsx          ← main page (imports all sections)
    layout.tsx        ← root layout, fonts, metadata
    globals.css       ← Tailwind base + custom CSS vars
  components/
    Nav.tsx
    Hero.tsx
    MetricsBar.tsx
    Services.tsx
    CaseStudies.tsx
    HowItWorks.tsx
    Testimonials.tsx
    About.tsx
    FinalCTA.tsx
    Footer.tsx
```

---

## SEO & Metadata

- Title: "Ultraspecific — AI Software & Workflow Solutions"
- Description: "Ultraspecific builds custom AI software, automated workflows, and digital systems for businesses. Hyper-specific solutions for specific problems."
- OG image: dark branded card with logo + tagline
- Semantic HTML throughout

---

## Quality Bar

- 60fps animations only
- Perfect Lighthouse score (Performance, Accessibility, Best Practices, SEO)
- No layout shifts (CLS = 0)
- No stock photos
- All text passes WCAG contrast ratio
- Mobile-first CSS, desktop enhanced
