# Aadinath Opticians — Eyewear E-Commerce (Vercel Ready)

A complete, lightweight e-commerce website + serverless API backend for **Aadinath Opticians** (`1-N-22, Vigyan Nagar, Kota, Rajasthan`), built with **Next.js 14 (App Router)**, **React**, and **Tailwind CSS**.

## Adding Your Real Frame Photos (Visible to Everyone on Vercel)
1. Place your real frame images (`.jpg`, `.png`, `.webp`) inside `public/frames/` (for example: `public/frames/rose-cateye.jpg`).
2. Update the `images` array for that product in `src/lib/products.js` to `images: ["/frames/rose-cateye.jpg"]`.
3. Commit/push to GitHub or deploy with `npx vercel` — everything in `public/` is served from Vercel's global CDN to all users.

## Eyewear Categorisation
Every product uses 3 orthogonal facets so customers can combine filters effortlessly:
- **Audience (`audience`):** `Men`, `Women`, `Child`
- **Frame Shape (`shape`):** `Cat Eye`, `Round`, `Rectangle`, `Aviator`
- **Material (`material`):** `Metal`, `Plastic`

## Key Features
- **Stock Privacy:** Only displays **In Stock** or **Out of Stock** (no exact inventory counts shown to visitors).
- **WhatsApp Enquiry on Product Pages:** **Chat on WhatsApp** button next to **Buy Now** & **Add to Cart**, pre-filled with product name, category, shape, material, lens option, quantity, price, and link.
- **Payment Gateway (`/checkout`):** Supports direct address + payment via **Razorpay** (`RAZORPAY_KEY_ID` + `RAZORPAY_KEY_SECRET`), **Direct UPI App Deep-Link**, **Card**, **Cash on Delivery**, and optional **Stripe**.
- **Contact & Map (`/contact`):** Store details (`1-N-22, Vigyan Nagar, Kota, Rajasthan 324005`), embedded Google Map showing Chasme Ki Dukaan in Vigyan Nagar, Kota, WhatsApp chat, and support form.

## Vercel Environment Variables
Set these in Vercel Project Settings → Environment Variables:
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: Your WhatsApp number with country code (e.g. `919829012345`)
- `NEXT_PUBLIC_STORE_UPI_ID`: Your store UPI ID (e.g. `yourname@okicici`)
- `RAZORPAY_KEY_ID` & `RAZORPAY_KEY_SECRET`: Enables live Razorpay Checkout popup
- `AUTH_SECRET`: Long random string for signing order receipts & session cookies
