# US Wedding Booking Frontend (React + Vite)

## Flow
1. Pay **deposit** via Stripe on Booking page.
2. Generate **contract draft** and **sign** it on Contract page.
3. Create & send **final invoice** (Stripe hosted invoice URL).

## Setup
```
cp .env.example .env
# Set VITE_API_URL and VITE_STRIPE_PUBLIC_KEY (test key)
npm install
npm run dev
```
