# Sprouts and Lands — Official Promotional Website

A cozy, interactive promotional website for the fictional indie pixel-art adventure **Sprouts and Lands** by **Mosslight Studio**.

- **Release Date:** 24 February 2027 at 3:30 PM IST
- **Platforms:** Steam & Epic Games Store
- **Price:** Free (Single Player)

## Tech Stack

- **Framework:** React 19
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **Typography:** Custom official game fonts (`Minecraft` for display headings and `DM Serif Text` for editorial copy)
- **Persistence:** Browser `localStorage` for simulated pre-booking records and booking ID lookup

## Key Features Implemented

- **Landing / Hero Section:** Official logo, tagline, release badges, calls to action, and interactive promotional artwork switcher.
- **About the Game:** World premise, gameplay overview, and official game dossier.
- **Interactive Character Showcase:** All five companions (**Lily**, **Bob**, **Bat**, **Honey**, and **Twinkle**) with three poses each (`Front`, `Side`, `Walking`), animated meadow walk cycle, daylight/twilight toggle, sprout watering interaction, and click-triggered reactions.
- **Game Features:** All four core pillars (*Whimsical Pixel World*, *Charming Companion Cast*, *Grow & Nurture*, *Relaxed Exploration*).
- **World Environments:** Interactive carousel and selector covering all four hand-crafted realms.
- **Gameplay Gallery:** Four mobile gameplay screenshots with an accessible native `<dialog>` lightbox, keyboard arrow navigation, and mechanics breakdown.
- **Pre-Booking System:** Full client-side form validation, unique `SAL-2027-XXXXXX` booking ID generation, `localStorage` persistence, confirmation card, and Booking ID retrieval.
- **Release Schedule & Countdown:** Live countdown to 24 February 2027 at 3:30 PM IST and platform CTAs.

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build locally:
   ```bash
   npm run preview
   ```
