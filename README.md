# Jewelry QR Composition, Cloud Inventory & Dynamic Pricing System

React + Vite + Tailwind CSS + Firebase business tool for jewelry retailers in India.

Project by: Rishit Chaudhary (23BCT0157), Siddharth Verma (23BCT0159), Sarthak (23BCI0139)  
Faculty: Dr. Thanuja R | BCSE301P | VIT Vellore | Winter Semester 2025-26

## Setup

1. Create a Firebase project.
2. Enable Authentication with Email/Password.
3. Create Firestore in production mode.
4. Copy `.env.example` to `.env` and fill in all `VITE_FIREBASE_*` values.
5. Install dependencies with `npm install`.
6. Start development with `npm run dev`.

## Firebase Structure

- `users/{uid}` stores `uid`, `username`, `email`, `role`, `createdAt`
- `jewelryItems/{docId}` stores jewelry composition, QR payload, SKU, and creator
- `rates/current` stores live gold and diamond rates plus pricing percentages

## Development Seed

- In development, open `/login`
- Use the `Seed Database` button once to create:
  - admin user: `admin@jewelqr.com` / `admin123`
  - staff user: `staff@jewelqr.com` / `staff123`
  - default rates
  - sample inventory items

## Routing

- `/login`
- `/admin/dashboard`
- `/admin/rates`
- `/staff/panel`
- `/scan`
- `/scan/:sku`

## Deployment Notes

- Deploy Firestore rules from `firestore.rules`
- Add your production Firebase environment variables before building
- Build with `npm run build`
