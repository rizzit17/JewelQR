<div align="center">

<img src="https://img.shields.io/badge/JewelQR-Premium%20Jewelry%20Management-gold?style=for-the-badge&logo=qrcode&logoColor=black" alt="JewelQR Banner" />

# ✦ JewelQR

### Jewelry QR Composition, Cloud Inventory & Dynamic Pricing System

*A premium full-stack web application for jewelry retailers — built for VIT Vellore, Winter Semester 2025–26.*

<br/>

![React](https://img.shields.io/badge/React_18-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-EF0090?style=flat-square&logo=framer&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?style=flat-square&logo=vercel)

</div>

---

## 📖 Overview

**JewelQR** is a real-world business tool designed for jewelry retailers in India. It combines a luxury-inspired dark dashboard UI with cloud-based inventory management, QR-linked jewelry tagging, and transparent live pricing workflows.

The platform serves three user roles:

| Role | Capability |
|------|-----------|
| 🔑 **Admin** | Manage rates, monitor inventory, view & print QR codes |
| 🛠 **Staff** | Create jewelry items, generate QR tags, view history |
| 👁 **Customer** | Scan QR codes, view composition, calculate live price |

---

## ✨ Features

### 🔑 Admin
- Secure login via Firebase Authentication
- Live dashboard with inventory statistics
- Real-time rate management: Gold, Real Diamond, CVD Diamond, Making Charges, Tax
- Searchable & paginated inventory view
- QR modal — view, download, and print item QR codes

### 🛠 Staff
- Secure staff login (shared login page)
- Jewelry item creation with category, purity, weight, diamond type
- Auto SKU generation (`JQ-YYYY-XXXXX`)
- Instant QR code generation & PNG download
- History view of previously created items

### 👁 Customer (Public)
- No login required
- QR scan via camera or manual SKU entry
- Jewelry composition display
- Live valuation with custom market rate input
- Full price breakdown: Gold · Diamond · Making · Tax · Total

---

## 🛠 Tech Stack

| Layer | Tools |
|-------|-------|
| **Frontend** | React 18, Vite, Tailwind CSS, React Router v6 |
| **Animations** | Framer Motion |
| **Icons / UI** | Lucide React, React Hot Toast |
| **Backend / DB** | Firebase Firestore, Firebase Authentication |
| **QR** | `qrcode.react`, `html5-qrcode` |
| **Deployment** | Vercel |

---

## 🗂 Folder Structure

```bash
src/
├── components/
│   ├── auth/           # LoginForm, ProtectedRoute
│   ├── admin/          # Sidebar, DashboardStats, RateManager, InventoryList
│   ├── staff/          # ItemCreationForm, QRCodeDisplay
│   ├── customer/       # QRScanner, CompositionCard, PriceCalculator, PriceBreakdownCard
│   └── shared/         # Navbar, LoadingSkeleton, GoldBorderCard, PageTransition
├── pages/
│   ├── LoginPage.jsx
│   ├── admin/          # AdminDashboard, RateManagement
│   ├── staff/          # StaffPanel
│   └── customer/       # ScanPage
├── firebase/           # config, auth, firestore, seedData
├── hooks/              # useAuth, useInventory
├── utils/              # skuGenerator, priceCalculator, validators
└── App.jsx
```

---

## ⚡ Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/your-username/JewelQR.git
cd JewelQR
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the project root:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

> A `.env.example` file is included in the repository for reference.

### 3. Run Locally

```bash
npm run dev       # Start dev server
npm run build     # Production build
npm run preview   # Preview production build
```

---

## 🔥 Firebase Setup

### Step 1 — Create a Firebase Project
Go to [Firebase Console](https://console.firebase.google.com) → New Project.

### Step 2 — Add a Web App
**Project Settings → Your apps → Add Web App** → copy config values into your `.env`.

### Step 3 — Enable Authentication
**Authentication → Sign-in method → Enable: Email/Password**

### Step 4 — Create Firestore Database
**Firestore Database → Create Database**
- Standard edition
- Region: Asia South (closest to India)
- Start in **Production mode**

### Step 5 — Publish Firestore Rules

```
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
```

---

## 🌱 Development Seed Data

In **development mode**, the login page includes a **"Seed Database"** button.

Click it **once** to create:
- 1 Admin user & 1 Staff user
- Default pricing rates
- 3 sample jewelry items

> ⚠️ Default seed credentials are defined in `src/firebase/seedData.js`. **Do not expose these in production or public repositories.**

---

## 🗺 Routing Structure

```
/                   → Redirect to /login
/login              → Login page (Admin & Staff)
/admin/dashboard    → Admin dashboard
/admin/rates        → Rate management
/staff/panel        → Staff panel
/scan               → Public scan page
/scan/:sku          → Public scan page with preloaded SKU
*                   → Redirect to /login
```

---

## 🔐 Authentication Flow

```
User submits login
      ↓
Firebase Auth verifies email/password
      ↓
Firestore users/{uid}.role is read
      ↓
Admin ──→ /admin/dashboard
Staff ──→ /staff/panel
Customer pages are fully public (no login required)
```

---

## 🗃 Firestore Data Model

### `users`
```js
{
  uid: string,
  username: string,
  email: string,
  role: "admin" | "staff",
  createdAt: timestamp
}
```

### `jewelryItems`
```js
{
  sku: string,
  category: string,
  goldPurity: string,        // e.g. "22K"
  goldWeight: number,        // in grams
  hasDiamond: boolean,
  diamonds: [
    { type: string, source: "Real" | "CVD", caratWeight: number }
  ],
  createdBy: string,
  createdAt: timestamp,
  qrData: string
}
```

### `rates/current`
```js
{
  goldRate: number,
  realDiamondRate: number,
  cvdDiamondRate: number,
  makingCharges: number,     // percentage
  taxPercentage: number,
  lastUpdated: timestamp,
  updatedBy: string
}
```

---

## 🧮 Price Calculation

Pricing is calculated using: **gold weight × purity multiplier + diamond value + making charges + tax**

Implemented in `src/utils/priceCalculator.js`.

Currency formatted with:
```js
new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value)
```

---

## 🏷 SKU Format

```
JQ-YYYY-XXXXX
Example: JQ-2026-00042
```

Implemented in `src/utils/skuGenerator.js`.

---

## 📦 QR Code Payload

Compact JSON embedded in each QR code to reduce density:

```json
{
  "sku": "JQ-2026-00042",
  "cat": "Gold Ring",
  "purity": "22K",
  "wt": 5.2,
  "diamonds": [
    { "type": "Round", "src": "Real", "ct": 0.4 }
  ]
}
```

---

## 🚀 Deployment — Vercel

### 1. Push to GitHub
Ensure `.env` is in `.gitignore` and **never committed**.

### 2. Import into Vercel
Go to [vercel.com](https://vercel.com) → Sign in with GitHub → Import your repo.

### 3. Build Settings

| Setting | Value |
|---------|-------|
| Framework Preset | Vite |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

### 4. Add Environment Variables
Add all six `VITE_FIREBASE_*` variables in **Vercel → Project Settings → Environment Variables**.

### 5. Authorize Domain in Firebase
**Firebase Console → Authentication → Settings → Authorized Domains → Add:**
```
your-project.vercel.app
```

---

## 🔒 Security Notes

- **Never commit `.env`** — keep it in `.gitignore`
- Firestore rules enforce role-based access server-side
- Admin-only mutations are validated in Firestore rules, not just the UI
- Seed credentials must be changed before any production use
- Always add your deployed domain to Firebase's Authorized Domains list

### Recommended `.gitignore`
```
node_modules/
dist/
.env
.vscode/
```

---

## 🔮 Future Improvements

- [ ] Inventory export to CSV / PDF
- [ ] Advanced analytics dashboard
- [ ] Multi-store / branch support
- [ ] Role management from admin panel
- [ ] Custom printable product tags
- [ ] Better production bundle splitting

---

## 👥 Authors

| Name | ID |
|------|----|
| Rishit Chaudhary | 23BCT0157 |
| Siddharth Verma | 23BCT0159 |
| Sarthak Miglani | 23BCI0139 |

---

## 🎓 Academic Information

| Field | Detail |
|-------|--------|
| Faculty | Dr. Thanuja R |
| Course | BCSE301P - Software Engineering |
| Institution | VIT Vellore |
| Semester | Winter Semester 2025–26 |

---

## 📄 License

This project is intended for **academic, demonstration, and business workflow use**.

---

<div align="center">

*Built with precision and a little bit of gold dust. ✦*

</div>
