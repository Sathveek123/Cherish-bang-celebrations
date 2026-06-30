# Cherish Bang Celebrations - Architecture & Design System

This document provides a detailed walkthrough of the global architecture, folder structure, design tokens, and technical configurations of the landing page.

---

## 1. Directory Structure

The project is built on Next.js 16 (App Router) using Tailwind CSS for global page configurations and raw vanilla styling tags (`styled-jsx`) for clean component-encapsulated design.

```text
Cherish Bang Celebrations/
├── app/
│   ├── favicon.ico
│   ├── globals.css          # Core design system stylesheet
│   ├── layout.js            # App wrapper, SEO metadata, hydration config
│   └── page.js              # Main page assembler
├── components/
│   ├── AboutStats.js        # About Us narrative + counting stats numbers
│   ├── BookingForm.js       # booking inputs + maps + contact panels
│   ├── CurtainHero.js       # Theatrical slow curtains intro + CTAs
│   ├── FaqAccordion.js      # Interactive single-column collapsibles
│   ├── Footer.js            # Footer social channels + navigation links
│   ├── HowItWorks.js        # Horizontal/vertical self-drawing process steps
│   ├── Navbar.js            # Blurred translucent sticky header
│   ├── PricingTiers.js      # Tier comparison + WhatsApp upsells
│   ├── RealMomentsGallery.js# True masonry gallery + lightboxes
│   ├── ServicesGrid.js      # 8 package menus + detailed package drawers
│   └── WhyChooseUs.js       # Objection-killing staggered grids
├── docs/                    # Project documentation markdown files
├── public/
│   └── images/              # 8 styled local image PNG assets
└── package.json
```

---

## 2. Design Tokens & Global CSS

The visual guidelines of the project are defined through standard CSS variables inside [globals.css](file:///d:/Client%20Projects/Cherish%20Bang%20Celebrations/app/globals.css).

### Color Palette
- **Deep Wine Crimson (`--wine`)**: `#3d1f33` — Used for main accents, dark headings, and premium card action highlights.
- **Teal / Obsidian Charcoal (`--curtain-dark`)**: `#1f0f1a` — Background color for the theatrical opening, Why Choose Us, Process, Instagram, and Booking sections.
- **Warm Gold (`--gold`)**: `#f2c879` — Used for highlight elements, numbers, badge gradients, and secondary CTA background colors.
- **Muted Coral Rose (`--rose`)**: `#c75d4d` — Brand indicator for sub-headings, checkmarks, and tags.
- **Premium Ivory Cream (`--ivory`)**: `#f7ede4` — Primary background color for the landing page body.
- **Muted Cream (`--ivory-dim`)**: `#e9d9cd` — Secondary background and card borders.

### Typography
- **Headings & Accents**: `Fraunces` (Google Font) — Serifs with low letter-spacing to build a premium, custom-tailored editorial feel.
- **Body & Microcopy**: `Work Sans` (Google Font) — Highly readable clean geometric sans-serif.
- **Numbers & Tags**: `Space Mono` (Google Font) — Monospaced layout to provide authenticity and technical precision.

---

## 3. SEO, Metadata & Global Configurations

### Layout Setup (`app/layout.js`)
Configured to ensure maximum local visibility in Bangalore:
- **Title**: `Cherish Bang Celebrations | Private Theatre & Outdoor Events, Hesaraghatta`
- **Metadata Description**: Structured with keywords targeting event decorators, private theatres, candlelight dinners, birthday setups, baby showers, and proposals in Hesaraghatta.
- **Hydration Bypass**: Configured with `suppressHydrationWarning` on the `<html>` root to block extension-induced HTML hydration warning mismatches.

---

## 4. Next.js Routing
The single-page landing page uses scroll anchors to jump between sections:
- `#about` → About Us
- `#services` → Services
- `#gallery` → Real Moments
- `#pricing` → Pricing Tiers
- `#process` → How It Works
- `#testimonials` → What Clients Say
- `#faqs` → FAQ list
- `#book` → Booking Form and Maps
