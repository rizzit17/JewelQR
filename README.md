# JewelQR
### Jewelry QR Composition, Cloud Inventory & Dynamic Pricing System

A premium full-stack web application for jewelry retailers in India to manage inventory, generate QR-based composition tags, and calculate dynamic jewelry pricing in real time.

---

## Project Overview

JewelQR is designed as a real business tool for jewelry stores. It combines luxury-inspired UI with cloud-based inventory management and transparent pricing workflows.

The platform allows:
- Admins to manage rates and monitor inventory
- Staff to create jewelry items and generate QR codes
- Customers to scan QR codes and view jewelry composition with live price calculation

---

## Key Features

### Admin Features
- Secure admin login with Firebase Authentication
- Dashboard with live inventory statistics
- Real-time rate management for:
  - Gold rate
  - Real diamond rate
  - CVD diamond rate
  - Making charges
  - Tax percentage
- Inventory overview with search and pagination
- QR modal for viewing, downloading, and printing item QR codes

### Staff Features
- Secure staff login using the same login page
- Jewelry item creation form
- Support for:
  - Category
  - Gold purity
  - Gold weight
  - Multiple diamonds
  - Real / CVD classification
- Automatic SKU generation
- Instant QR code generation
- QR download as PNG
- View previously created items

### Customer Features
- Public scan page without login
- QR scan using camera
- Manual SKU input fallback
- Jewelry composition display
- Market rate input for live valuation
- Price breakdown including:
  - Gold value
  - Diamond value
  - Making charges
  - Tax
  - Total price

---

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router v6
- Framer Motion
- Lucide React
- React Hot Toast

### Backend / Database
- Firebase Firestore
- Firebase Authentication

### QR Features
- `qrcode.react`
- `html5-qrcode`

---

## UI / UX Design Highlights
- Luxury jewelry inspired dark dashboard aesthetic
- Gold-accent visual system
- Elegant typography using:
  - Playfair Display
  - DM Sans
  - JetBrains Mono
- Mobile-first responsive design
- Sidebar for admin on desktop
- Drawer behavior on mobile
- Smooth page transitions with Framer Motion
- Skeleton loaders for async data
- Premium scan page reveal animations
- Gold border glow cards
- Toast notifications for actions and errors

---

## Folder Structure

```bash
src/
├── components/
│   ├── auth/
│   │   ├── LoginForm.jsx
│   │   └── ProtectedRoute.jsx
│   ├── admin/
│   │   ├── AdminSidebar.jsx
│   │   ├── DashboardStats.jsx
│   │   ├── RateManager.jsx
│   │   └── InventoryList.jsx
│   ├── staff/
│   │   ├── ItemCreationForm.jsx
│   │   └── QRCodeDisplay.jsx
│   ├── customer/
│   │   ├── QRScanner.jsx
│   │   ├── CompositionCard.jsx
│   │   ├── PriceCalculator.jsx
│   │   └── PriceBreakdownCard.jsx
│   └── shared/
│       ├── Navbar.jsx
│       ├── LoadingSkeleton.jsx
│       ├── GoldBorderCard.jsx
│       └── PageTransition.jsx
├── pages/
│   ├── LoginPage.jsx
│   ├── admin/
│   │   ├── AdminDashboard.jsx
│   │   ├── RateManagement.jsx
│   │   └── shared.js
│   ├── staff/
│   │   └── StaffPanel.jsx
│   └── customer/
│       └── ScanPage.jsx
├── firebase/
│   ├── config.js
│   ├── auth.js
│   ├── firestore.js
│   └── seedData.js
├── hooks/
│   ├── useAuth.jsx
│   └── useInventory.js
├── utils/
│   ├── skuGenerator.js
│   ├── priceCalculator.js
│   └── validators.js
└── App.jsx
Environment Variables
Create a .env file in the root of the project and add:

env

VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
A sample file is already included as:

txt

.env.example
Firebase Setup
1. Create a Firebase Project
Go to Firebase Console and create a new project.

2. Add a Web App
Inside your Firebase project:

Open Project Settings
Scroll to Your apps
Add a Web App
Copy the config values into your local .env
3. Enable Authentication
Go to:

txt

Firebase Console -> Authentication -> Sign-in method
Enable:

Email/Password
4. Create Firestore Database
Go to:

txt

Firebase Console -> Firestore Database
Recommended setup:

Standard edition
Region closest to India if available
Start in Production mode
5. Publish Firestore Rules
Use the rules from firestore.rules.

Recommended rules:

txt

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read: if request.auth != null && request.auth.uid == uid;
      allow create: if request.auth != null && request.auth.uid == uid;
      allow update, delete: if false;
    }

    match /jewelryItems/{itemId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == "admin";
    }

    match /rates/{docId} {
      allow read: if true;
      allow write: if request.auth != null &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == "admin";
    }
  }
}
Installation
Clone the repository and install dependencies:

bash

git clone https://github.com/your-username/JewelQR.git
cd JewelQR
npm install
Run the Project Locally
Start the development server:

bash

npm run dev
Build for production:

bash

npm run build
Preview the production build:

bash

npm run preview
Development Seed Data
In development mode, the login page includes a Seed Database button.

Click it once to create:

1 Admin user
1 Staff user
Default rates
3 Sample jewelry items
Default Credentials
txt

Admin
Email: admin@jewelqr.com
Password: admin123
txt

Staff
Email: staff@jewelqr.com
Password: staff123
Routing Structure
txt

/                   -> Redirect to /login
/login              -> Login page
/admin/dashboard    -> Admin dashboard
/admin/rates        -> Admin rate management
/staff/panel        -> Staff panel
/scan               -> Public scan page
/scan/:sku          -> Public scan page with preloaded SKU
*                   -> Redirect to /login
Authentication Flow
Admin and Staff both log in via /login
Firebase Auth verifies email/password
Firestore users/{uid} document determines role
Admin is redirected to /admin/dashboard
Staff is redirected to /staff/panel
Customer pages are public and do not require login
Firestore Data Model
users
js

{
  uid: string,
  username: string,
  email: string,
  role: "admin" | "staff",
  createdAt: timestamp
}
jewelryItems
js

{
  sku: string,
  category: string,
  goldPurity: string,
  goldWeight: number,
  hasDiamond: boolean,
  diamonds: [
    {
      type: string,
      source: string,
      caratWeight: number
    }
  ],
  createdBy: string,
  createdAt: timestamp,
  qrData: string
}
rates/current
js

{
  goldRate: number,
  realDiamondRate: number,
  cvdDiamondRate: number,
  makingCharges: number,
  taxPercentage: number,
  lastUpdated: timestamp,
  updatedBy: string
}
Price Calculation Logic
Jewelry pricing is calculated using:

Gold weight
Gold purity multiplier
Real or CVD diamond rates
Making charges percentage
Tax percentage
Implemented in:

txt

src/utils/priceCalculator.js
Currency formatting uses:

js

new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR'
}).format(value)
SKU Generation
SKU format:

txt

JQ-YYYY-XXXXX
Example:

txt

JQ-2026-00042
Implemented in:

txt

src/utils/skuGenerator.js
Validation Rules
Implemented in:

txt

src/utils/validators.js
Rules include:

Gold weight must be greater than 0
Gold weight above 500g gives warning but is allowed
Carat weight must be greater than 0 and at most 50
Gold rate must be positive
Diamond rate must be positive if required
Password minimum length is 6
All required fields show inline validation errors
QR Data Format
QR code payload uses compact JSON to reduce density:

json

{
  "sku": "JQ-2026-00042",
  "cat": "Gold Ring",
  "purity": "22K",
  "wt": 5.2,
  "diamonds": [
    {
      "type": "Round",
      "src": "Real",
      "ct": 0.4
    }
  ]
}
Deployment on Vercel
1. Push to GitHub
Make sure your project is pushed to GitHub and .env is excluded from version control.

2. Import Project into Vercel
Go to Vercel
Sign in with GitHub
Import your repository
3. Configure Build Settings
Recommended Vercel settings:

Framework Preset: Vite
Install Command: npm install
Build Command: npm run build
Output Directory: dist
4. Add Environment Variables
Add these in Vercel Project Settings:

VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
5. Add Authorized Domain in Firebase
After deployment, go to:

txt

Firebase Console -> Authentication -> Settings -> Authorized domains
Add your Vercel domain, for example:

txt

your-project.vercel.app
Important Security Notes
Never commit .env
Keep .env inside .gitignore
Publish Firestore rules in Firestore Database, not Realtime Database
Restrict access to admin-only actions using role checks
Add your deployed domain to Firebase Authentication authorized domains
Recommended .gitignore
gitignore

node_modules
dist
.env
.vscode
Future Improvements
Better bundle splitting for smaller production chunks
Inventory export to CSV or PDF
Advanced analytics dashboard
Customer-facing hosted scan landing page enhancements
Multi-store / branch support
Role management from admin dashboard
Custom printable product tags
Authors
Rishit Chaudhary — 23BCT0157
Siddharth Verma — 23BCT0159
Sarthak — 23BCI0139
Academic Information
Faculty: Dr. Thanuja R
Course: BCSE301P
Institution: VIT Vellore
Semester: Winter Semester 2025-26
License
This project is intended for academic, demonstration, and business workflow use.



If you want, I can also give you a more polished README version with:
- shields.io badges
- live demo section
- screenshots section
- feature cards
- animated GIF placeholders
- cleaner GitHub presentation style
