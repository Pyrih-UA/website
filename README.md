# Національний конкурс пирогів

Next.js starter for the competition website.

## Getting started

Install dependencies with `npm install`, then run `npm run dev` and open http://localhost:3000.

## Deploy to Cloudflare

Use Node.js 24.22 or later in the Node.js 24 LTS line and `cf` 1.0.0-rc.7 or later. Sign in with `cf auth login` and run `npm run deploy:cloudflare`. This exports the site to `out/` and publishes it as static assets at `https://pyrih-competition.<account-subdomain>.workers.dev`.

## Content to add

Replace the placeholder copy with competition details, partner logos, jury information, photos and recipes. Update the contact section and footer with the real contact details. The countdown component is in `src/components/home/Countdown.tsx`; set the official date and add it to the homepage when the date is confirmed. Recipe detail URLs return a 404 until recipes are published. When adding a dynamic recipe route, use `generateStaticParams` to include each published recipe in the static export.
