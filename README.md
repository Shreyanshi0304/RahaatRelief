# Raahat Relief

**Raahat Relief** is a hyperlocal micro-service booking platform connecting households, RWAs, and NGOs with verified retired personnel from India's uniformed forces (**Indian Army, Indian Navy, Indian Air Force, Indian Coast Guard, and CAPF**).

Communities get reliable hourly help starting from 45 minutes, while volunteers earn transparently with **90–92%** of every booking going directly to the volunteer and an **8–10%** platform fee.

## Features

- **Location-Aware Booking**: Global city/pincode selector updates hourly service rates and nearby volunteer counts automatically across India.
- **6 Hourly Services**: Elder Care, Electrical & Solar, CCTV & Wi-Fi, Water Pump & Power, Emergency & Relief, and Fitness & Safety.
- **My Bookings**: Track upcoming and completed bookings, assign a nearby volunteer in one click, and verify & settle payouts.
- **Verified Volunteers**: Browse retired defence and security personnel by branch (Army, Navy, Air Force, Coast Guard, CAPF).
- **Cities & Rates**: Simple price checker and city-wise starting rates before you book.

## Public Indian Data Sources Used

Behind the scenes, pricing, skill matching, and regional volunteer availability in `src/data/indianDatasets.ts` draw from public Indian datasets:

- **Supply & Skills**: Kendriya Sainik Board (KSB) / PIB state-wise veteran counts, DGR Directory of Equation of Service Trades, National Classification of Occupations (NCO-2015)
- **Community Demand**: NITI Aayog NGO Darpan Master Data, MY Bharat & NYKS community categories
- **Hyperlocal Location**: India Post All India Pincode Directory (OGD API), Local Government Directory (LGD)
- **Fair Pricing & 8–10% Fee**: MoSPI Periodic Labour Force Survey (PLFS) wage baselines, Urban Company India Services Dataset, India Gig & Platform Workers benchmarks

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4 (`Instrument Sans` typography)
- Lucide Icons

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Type-check or build for production**

   ```bash
   npm run lint
   npm run build
   ```
