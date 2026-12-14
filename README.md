# GridRecto — Digital Product, Brand & Motion Studio

A dark editorial landing page built with React, Vite, Tailwind CSS v4, and Framer Motion for **GridRecto**, an independent digital product, brand identity, and motion studio.

**Live Demo:** [https://hababaa-end.github.io/gridrecto/](https://hababaa-end.github.io/gridrecto/)

---

## Overview

GridRecto pairs high-contrast dark editorial typography (`Syne` + `Inter`) with disciplined Framer Motion choreography, custom dark surface textures, and accessible interactive flows built to convert prospective clients.

### Key Features

- **Sticky Glassmorphic Navbar (`GRID.`)**: Scroll-aware blur header, `IntersectionObserver`-driven active section indicators, and a focus-trapped full-screen mobile navigation drawer.
- **Hero with Cursor Spotlight**: Staggered headline mask reveal, pulsing availability status badge, 4-column studio metrics, and a desktop-only Electric Lime (`#D4FF3F`) radial spotlight.
- **Smooth-Pause Capabilities Marquee**: `useAnimationFrame`-powered horizontal ticker that decelerates smoothly to a stop on hover and wraps cleanly under `prefers-reduced-motion`.
- **Selected Work Bento & Case Study Modal**: Asymmetric 4-project portfolio grid (`Veltrix AI`, `Aurelia Botanicals`, `PulsePay`, `Nordic Roast Co.`) with custom WebP covers, automatic CSS gradient fallbacks, and an accessible detail modal.
- **Reactive Services Showcase**: Expandable 4-row capabilities accordion paired with a sticky architectural SVG visual panel on desktop.
- **Scroll-Driven Process Timeline**: Vertical 4-step sprint timeline (`01`–`04`) with a Framer Motion `useScroll` progress line and illuminated step badges.
- **Client Notes & Engagement Pricing**: Client testimonials with portrait avatars and an interactive pricing switcher (`Project-Based` vs. `Monthly Retainer`) using `layoutId` pill transitions.
- **Discovery Call Booking Flow**: Global modal with pre-filled tier/service context, client-side validation (on-blur + focusable error summary), loading state, and personalized confirmation.

---

## Tech Stack

- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with `@theme` design tokens
- **Motion:** Framer Motion (`useReducedMotion` + `<MotionConfig reducedMotion="user">`)
- **Icons:** Lucide React + custom social icons in `public/images/social/`
- **Testing & Linting:** Vitest, Testing Library, jsdom, Oxlint
- **Deployment:** GitHub Actions → GitHub Pages

---

## Project Structure

```text
gridrecto/
├─ .github/workflows/deploy.yml   # Automated CI test, build & GitHub Pages deploy
├─ public/
│  ├─ favicon.svg                 # Vector G. mark in Electric Lime
│  └─ images/
│     ├─ work/                    # 4 case study cover images (16:10 WebP)
│     ├─ backgrounds/             # 3 dark editorial textures (16:9 WebP)
│     ├─ avatars/                 # Client portrait avatars (1:1 WebP)
│     ├─ social/                  # Footer social icons (PNG)
│     └─ README.md                # Asset replacement guide
└─ src/
   ├─ components/
   │  ├─ booking/                 # BookingModal, BookingForm, BookingSuccess
   │  ├─ layout/                  # Navbar, MobileMenu, Footer
   │  ├─ sections/                # Hero, Marquee, SelectedWork, Services, Process,
   │  │                           # Testimonials, Pricing, FinalCta, CaseStudyModal
   │  └─ ui/                      # Button, Modal, Reveal, SmartImage, SectionBackdrop
   ├─ context/                    # Global BookingProvider & useBooking hook
   ├─ data/                       # Modular copy & structured content files
   ├─ hooks/                      # useFocusTrap, useLockBodyScroll, useActiveSection, useFinePointer
   └─ lib/                        # assetUrl, motion physics, validateBooking, submitBooking
```

---

## Getting Started

### Prerequisites

- Node.js 20+ (tested on Node 22 / 26)
- npm 10+

### Installation & Local Development

```bash
git clone https://github.com/hababaa-end/gridrecto.git
cd gridrecto
npm install
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server at `http://localhost:5173` |
| `npm run test` | Run Vitest in watch mode |
| `npm run test:run` | Run the full unit and integration test suite once |
| `npm run lint` | Run Oxlint across the codebase |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Customization

- **Content & Pricing:** All headlines, metrics, case studies, services, process steps, testimonials, and pricing tiers live in `src/data/*.js`.
- **Visual Assets:** Replace any cover, background texture, avatar, or social icon under `public/images/`. See `public/images/README.md` for dimensions and fallback behavior.
- **Form Submission Backend:** `src/lib/submitBooking.js` is isolated as a single async function ready to connect to Formspree, EmailJS, or a custom API endpoint.

---

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs `npm ci`, `npm run test:run`, `npm run build` (automatically resolving `/gridrecto/` asset paths via `vite.config.js` and `assetUrl.js`), and publishes `dist/` to GitHub Pages.

---

## Showcase Note

Concept portfolio project created for **GridRecto**. Client names, case studies, and studio metrics are illustrative.
