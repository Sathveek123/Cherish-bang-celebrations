# Cherish Bang Celebrations - Component Specifications

This document catalogs the interactive behavior, motion dynamics, responsiveness, and component configurations for every section of the landing page.

---

## 1. Curtain Hero (`components/CurtainHero.js`)
- **Visuals**: A deep wine/charcoal background featuring gold stage spotlights, a slow-moving physical stage curtain layout, and staggered title reveals.
- **Theatrical Curtains**: Two curtain divs (`.curtain.left`, `.curtain.right`) that slide outwards on load. Curtain speeds are set to a slow, dramatic `3.5s` transition.
- **Mobile Behavior**: The curtain width parameters wrap to `58%` on screens under `768px` to ensure visual coverage during the slide animation. The trust strip shifts into a vertical column.

---

## 2. About & Stats (`components/AboutStats.js`)
- **Layout**: Asymmetrical 60/40 desktop layout featuring a descriptive narrative card next to a large image card carrying an overlapping `78+ Events Styled` badge.
- **Triggered Counters**: Implements a scroll-triggered `CountUpNumber` observer that starts animating from `0` to the target stats (`297+`, `78+`, `5.0`) when the numbers enter the viewport.

---

## 3. Why Choose Us (`components/WhyChooseUs.js`)
- **Theme**: Dark `--curtain-dark` background with translucent wine-tinted cards (`rgba(61, 31, 51, 0.38)`).
- **Rhythm**: Staggers cards vertically using alternating translate styles to provide an organic, offset grid layout on desktop viewports.
- **Numbers**: Displays gold-to-rose circular gradient icon badges next to monospace index marks (`01` to `06`).
- **Hover States**: Framer Motion spring-based hover lifts (`y: -6`) with deep ambient drop shadows.

---

## 4. Services Grid (`components/ServicesGrid.js`)
- **Layout**: 4-column desktop grid that turns into a 3-column square image-gallery grid layout on mobile screens to save vertical scroll space.
- **Filters**: Re-sorts the 8 celebration cards. Active tabs feature a sliding background indicator using Framer Motion's `layoutId`.
- **Detail Drawers**: Clickable cards open a lightweight modal containing detail descriptions, bulleted inclusions, and a booking shortcut that auto-fills options and smooth-scrolls to the form.
- **Images**: Fixed aspect-ratio (`4:5` portrait-leaning on desktop, `1:1` square tiles on mobile) with a sepia gold-wine color grade.

---

## 5. Real Moments Gallery (`components/RealMomentsGallery.js`)
- **True Masonry**: Employs a custom CSS grid-auto-rows masonry layout (`grid-auto-rows: 10px; gap: 12px;`) where cards span different row heights (`21`, `31`, `42`) to create a Pinterest-style layout.
- **Mobile Grid**: Shuffled into a dense 2-column masonry grid (not single-column).
- **Reflow Animation**: Uses Framer Motion's `layout` layout-transitions on filtered tiles so items slide smoothly into new slots when tabs are changed.
- **Instagram UGC Markers**: Placeholders are marked with an Instagram glyph in the top-right corner.
- **Lightbox**: Clickable tiles open a lightbox containing photo details, verified labels, and booking shortcuts.

---

## 6. Pricing Packages (`components/PricingTiers.js`)
- **Tiers**: Starter Surprise (₹199), Premium Celebration (₹2,999), and Luxe Experience (₹4,999).
- **Elevated Hero T2**: The Premium card is scaled up, given a gold border, and fitted with an overlapping `✦ Most Popular` ribbon.
- **Mobile Stack Ordering**: Visually reorders cards on mobile to display the **Premium card first**, followed by Luxe, followed by Starter.
- **CTA Actions**: Button states range from ghost outlines (Starter) to solid gold (Premium) and solid wine (Luxe).

---

## 7. Process Timeline (`components/HowItWorks.js`)
- **Timelines**:
  - **Desktop**: Horizontal 3-step timeline connected by an SVG dashed gradient path that draws itself left-to-right (`pathLength` 0 → 1) on scroll.
  - **Mobile**: Rotates the SVG path to run vertically along the left side, with row cards positioned next to it.
- **Watermarks**: Displays low-opacity watermark numbers (`01`, `02`, `03`) at `3.5rem` behind the steps.

---

## 8. Testimonials & Feed (`components/Testimonials.js`)
- **Quotes (Block A)**: Features italic serif text with a checkmark-verified badge inside a 3-column review card row (horizontal snap-scroll on mobile).
- **Instagram Strip (Block B)**: Features a crimson background, an animated follower counter (0 → 297+), and 4 square post preview tiles displaying likes/comments overlays on hover.

---

## 9. FAQ Accordion (`components/FaqAccordion.js`)
- **Layout**: Centered, single-column accordion layout with thin divider lines.
- **Trigger**: Clickable question row containing a gold `+` sign that rotates `45°` into a `×` close button upon expansion.
- **Config**: First item is set open by default to indicate interactivity on load.

---

## 10. Booking Form & Maps (`components/BookingForm.js`)
- **Layout**: 2-column desktop layout (Form on left, contacts and maps on right) that stacks vertically on mobile (Form first, contacts second, maps last).
- **Interactive State**: Submit actions transition the button into a success indicator (`Sent! We'll be in touch shortly ✓`) for 2 seconds before forwarding the formatted text straight to WhatsApp.
- **Google Maps**: Filtered using a CSS desaturation and inversion rule to match the page's deep crimson aesthetic. Pinned with a corner label tag.
