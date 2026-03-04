# DataPulse

A modern, responsive landing page for DataPulse — a SaaS analytics dashboard. The site highlights the product with a hero containing a screenshot, a features grid, tiered pricing cards, and customer testimonials. Admin CRUD endpoints allow content updates and a simple health endpoint for monitoring.

## Features
- Hero with CTA and responsive screenshot placeholder
- Features grid with admin-managed content
- Pricing tiers with monthly/yearly toggle
- Testimonials list with navigation
- Admin-protected REST endpoints using an API key
- Health check endpoint

## Setup
```bash
cp .env.example .env
npm install
npm run dev
```

## Environment Variables
- `DATABASE_URL` - Prisma SQLite connection string
- `NEXT_PUBLIC_APP_URL` - Base URL for client fetch
- `ADMIN_API_KEY` - API key for admin write endpoints

## API Endpoints
- `GET /api/health`
- `GET /api/hero`
- `PUT /api/hero` (admin)
- `GET /api/features`
- `POST /api/features` (admin)
- `GET /api/pricing`
- `PUT /api/pricing/:id` (admin)
- `GET /api/testimonials`
- `POST /api/testimonials` (admin)
- `GET /api/site-settings`
- `PUT /api/site-settings` (admin)

## Admin Authentication
Include `X-API-Key: <ADMIN_API_KEY>` in write requests.
