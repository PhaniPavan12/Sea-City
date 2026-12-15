# Hotel Sea & City — Website (First Draft)

I've put together the website for **Hotel Sea & City** (Aberdeen Bazar, Port Blair) based on our design reference, storefront display banner, and property tariff sheet. Only the public rack rates are displayed here, and bookings route directly to our reservation desk via WhatsApp.

## Project Structure

```text
hotel-sea-and-city-website/
├── index.html          # Main markup, banner-style wordmark, favicon, and Tailwind config
├── css/
│   └── styles.css      # Custom typography, card shadows, mobile form fixes & active nav styles
├── js/
│   └── app.js          # Room inventory, rack rates, occupancy logic, date validation & WhatsApp flow
├── images/             # Hotel logo and room/property photos
└── README.md
```

## What's Included

- **Rooms & Rates (Rack Rates Only):**
  - **Premium Sea View Room** — ₹3,499 / night (panoramic ocean view & private balcony)
  - **Deluxe City Room** — ₹2,999 / night (central Aberdeen Bazar & city view)
- **Occupancy & Add-Ons:** Rooms are double occupancy (2 guests/room) with up to 1 extra guest per room via Extra Mattress (₹699/pp). Optional Breakfast (₹199/pp) and Food Add-On (₹400/pp) calculate live across rooms, guests, and nights.
- **Interactive Views:** Home landing page, filterable Rooms & Suites collection, Room Detail page with a 4-photo gallery, strict date validation, and a WhatsApp booking request form pre-filled for `+91 99335 94050`.

## Running Locally

Because the images and scripts are separated into local folders, open `index.html` using a local server (for example, the VS Code **Live Server** extension or `python3 -m http.server`) or upload the entire folder to any static host such as Netlify, Vercel, GitHub Pages, or cPanel.
