# Cherish Bang Celebrations - Client Handover Guide

This guide describes how to manage content, swap mockups with real photos, change prices, edit copies, and deploy changes.

---

## 1. Swapping AI Images for Real Photos

Over time, you will want to replace the AI placeholder images (`/images/...`) in the Services grid and Gallery sections with real photos of your styled events.

### Step 1: Upload the Photo
Upload your new `.png` or `.jpg` photo into the `public/images/` directory.

### Step 2: Edit Gallery Data
Open `components/RealMomentsGallery.js`. Locate the `galleryItems` array near the top of the file (lines 22-163).
Find the item you want to edit and update the key-values:
```javascript
{
  id: 2,
  category: "theatre",
  title: "Premium Movie Date Setup",
  price: "From ₹2,999",
  img: "/images/your_new_real_image.png", // Update this file path!
  span: "normal",
  isRealPhoto: true,                      // Set to true to show the Instagram glyph icon!
  location: "Hesaraghatta Hub · May 2026"  // Update location and date!
}
```

### Step 3: Edit Services Grid Data
Open `components/ServicesGrid.js`. Locate the `services` array near the top of the file (lines 21-163) and update the `image` path.

---

## 2. Adjusting Prices or Tiers

To change prices or package descriptions:
1. Open [components/PricingTiers.js](file:///d:/Client%20Projects/Cherish%20Bang%20Celebrations/components/PricingTiers.js).
2. Locate the `tiers` array near the top of the file.
3. Edit the fields like `price`, `desc`, `features`, or `cta`.
4. Run `npm run build` to compile the static updates.

---

## 3. Editing Forms and WhatsApp Links

To modify the WhatsApp API recipient number or pre-filled greeting message:
1. Open [components/BookingForm.js](file:///d:/Client%20Projects/Cherish%20Bang%20Celebrations/components/BookingForm.js).
2. Locate the `wa.me/919901708569` strings and replace `919901708569` with your target WhatsApp mobile number (include country code `91` without spaces or special characters).
3. The booking form compiles user inputs into a formatted greeting template. You can customize this template inside the `handleSubmit` method.

---

## 4. Launching in Production

To build the static optimized application for deployment:
1. Propose building the production bundle:
   ```bash
   npm run build
   ```
2. Export it or run it on your target provider (Vercel, Netlify, or self-hosted PM2 server).
3. Start the server using:
   ```bash
   npm run start
   ```
