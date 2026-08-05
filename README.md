# 🐓 Gavran Heritage — Premium Gavran Poultry Platform

> **आस्सल गावरान चव, थेट शेतातून तुमच्या ताटात.**  
> *Authentic Gavran Flavor — Straight from the Farm to Your Plate.*

[![Live Website](https://img.shields.io/badge/Live-gavran--heritage.web.app-orange?style=for-the-badge&logo=firebase)](https://gavran-heritage.web.app)
[![GitHub](https://img.shields.io/badge/GitHub-Naru2611%2FGavran--Heritage-black?style=for-the-badge&logo=github)](https://github.com/Naru2611/Gavran-Heritage)
[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=for-the-badge&logo=typescript)](https://typescriptlang.org)

---

## 📖 Overview

**Gavran Heritage** is a full-stack enterprise e-commerce platform for premium free-range (`Gavran`) poultry — a traditional Indian breed prized for its rich, authentic flavor. Built for **Adivasi Connect**, the platform bridges tribal farmers and urban consumers, empowering indigenous poultry farming communities across Maharashtra.

The platform supports end-to-end business operations: product discovery, cart & checkout, OTP-based authentication, Razorpay payments, WhatsApp order notifications, delivery tracking, admin dashboard, and loyalty rewards.

---

## 🌐 Live Links

| Resource | URL |
|---|---|
| 🌍 **Live Website** | https://gavran-heritage.web.app |
| 🔥 **Firebase Console** | https://console.firebase.google.com/project/gavran-heritage |
| 📦 **GitHub Repository** | https://github.com/Naru2611/Gavran-Heritage |

---

## ✨ Features

### 🛒 Customer Experience
- **Product Catalog** — Browse Gavran chicken, specialty cuts, and farm-fresh eggs
- **Smart Cart & Checkout** — Persistent cart with delivery slot selection
- **OTP Authentication** — Firebase Phone Auth (10,000 free SMS/month)
- **Order Tracking** — Real-time delivery tracking with QR codes
- **Wishlist** — Save favorite products for later
- **AI Recommendations** — Personalized product suggestions
- **Subscription Plans** — Weekly/monthly recurring delivery with discounts
- **Loyalty Rewards** — Points system for repeat customers
- **Multilingual** — English & Marathi (मराठी) language support

### 💳 Payments
- **Razorpay** — UPI, Cards, Net Banking
- **UPI Direct** — Custom UPI VPA integration
- **COD** — Cash on Delivery support

### 📲 Notifications
- **WhatsApp Business API** — Order confirmations, dispatch alerts
- **In-app Notifications** — Real-time order status updates

### 🏢 Admin Dashboard
- **Sales Analytics** — Revenue, orders, customer metrics
- **Customer Management** — Browse and manage customer accounts
- **Role-Based Access** — `SUPER_ADMIN`, `ADMIN`, `MANAGER`, `STAFF`, `DELIVERY_STAFF`
- **Audit Logs** — Full activity trail for compliance

### 🔍 SEO & Marketing
- **Schema Markup** — JSON-LD structured data for rich Google results
- **Sitemap & Robots.txt** — Auto-generated for search crawlers
- **Google Search Console** — Verification ready
- **Open Graph** — Social media preview cards

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org) (App Router, Static Export) |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS 3 + Custom CSS |
| **Animation** | Framer Motion + GSAP |
| **Database** | PostgreSQL via [Prisma ORM](https://prisma.io) |
| **Cache / Queue** | Redis + BullMQ |
| **Auth** | Firebase Phone Auth (OTP) + JWT (server sessions) |
| **Payments** | Razorpay + UPI |
| **Messaging** | WhatsApp Business Cloud API |
| **Storage** | Cloudinary (media) |
| **Hosting** | Firebase Hosting (static) |
| **Icons** | Lucide React |

---

## 🗂️ Project Structure

```
gavran-heritage/
├── prisma/
│   └── schema.prisma          # PostgreSQL database schema
├── public/
│   └── images/                # Product & team photos
├── src/
│   ├── app/                   # Next.js App Router pages & API routes
│   │   ├── api/               # REST API endpoints
│   │   │   ├── auth/          # OTP login, register, JWT sessions
│   │   │   ├── orders/        # Order creation & payment verification
│   │   │   ├── cart/          # Cart management
│   │   │   ├── wishlist/      # Wishlist CRUD
│   │   │   ├── admin/         # Analytics & customer management
│   │   │   └── webhooks/      # WhatsApp webhook handler
│   │   ├── shop/              # Product listing page
│   │   ├── about/             # Company & farm story
│   │   ├── impact/            # Community impact dashboard
│   │   ├── admin/             # Admin panel
│   │   └── ...                # 20+ pages total
│   ├── components/            # 30+ reusable React components
│   ├── context/               # React Context providers
│   │   ├── AuthContext        # Customer authentication state
│   │   ├── CartContext        # Cart state management
│   │   ├── LanguageContext    # EN/MR translation
│   │   └── ThemeContext       # Light/dark theme
│   ├── lib/
│   │   ├── client/            # Firebase, client-side helpers
│   │   └── server/            # Prisma, JWT, Redis, Razorpay, WhatsApp
│   ├── data/                  # Static data (products, translations)
│   ├── types/                 # TypeScript type definitions
│   └── utils/                 # Utility functions
├── .env.example               # Environment variable template
├── Dockerfile                 # Docker container config
├── docker-compose.yml         # Local full-stack dev environment
├── firebase.json              # Firebase Hosting config
└── next.config.mjs            # Next.js config (static export)
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL 15+
- Redis 7+
- Firebase project (for Phone Auth)
- Razorpay account

### 1. Clone the Repository

```bash
git clone https://github.com/Naru2611/Gavran-Heritage.git
cd Gavran-Heritage
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your actual credentials (see [Environment Variables](#-environment-variables) below).

### 4. Set Up the Database

```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🐳 Docker (Full Stack Local Setup)

Run the complete stack (Next.js + PostgreSQL + Redis + Nginx) with one command:

```bash
docker-compose up -d
```

---

## 🔑 Environment Variables

Copy `.env.example` to `.env.local` and fill in the values:

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `REDIS_URL` | Redis connection URL |
| `JWT_SECRET` | Secret key for JWT signing |
| `NEXT_PUBLIC_FIREBASE_*` | Firebase project credentials |
| `RAZORPAY_KEY_ID` / `SECRET` | Razorpay API keys |
| `DEFAULT_UPI_VPA` | UPI Virtual Payment Address |
| `WHATSAPP_*` | WhatsApp Business Cloud API credentials |
| `CLOUDINARY_*` | Cloudinary media storage credentials |

---

## 📦 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build production static export |
| `npm run start` | Start production server |
| `npm run deploy` | Build & deploy to Firebase Hosting |
| `npm run lint` | Run ESLint |

---

## 🗄️ Database Schema

The platform uses **PostgreSQL** with **Prisma ORM** featuring these core models:

- `Customer` — Mobile-authenticated buyers with buyer type classification
- `AdminUser` — Staff with role-based access control
- `Product` / `Category` / `Inventory` — Product catalog with live stock
- `Order` / `OrderItem` / `Payment` — Order lifecycle management
- `Cart` / `Wishlist` — Shopping experience
- `Subscription` — Recurring delivery plans
- `DeliveryTracking` — Real-time driver tracking
- `RewardAccount` — Loyalty points system
- `AuditLog` — Admin activity logging

---

## 🌍 Deployment

### Firebase Hosting (Static)
```bash
npm run deploy
```
> ⚠️ **Note:** Firebase Hosting serves the static export only. API routes (auth, orders, payments) require a Node.js server environment.

### Full-Stack (Recommended for API routes)
For complete functionality including API routes, deploy to:
- **[Vercel](https://vercel.com)** — Connect your GitHub repo for automatic deployments
- **Docker** — Use the included `Dockerfile` and `docker-compose.yml`

---

## 👨‍💼 Leadership

| Role | Person |
|---|---|
| **Founder & CEO** | Naru (Naresh Waskle) |
| **COO** | Tushar |

---

## 🤝 Mission

Gavran Heritage is built under **Adivasi Connect** — a social enterprise dedicated to empowering indigenous farming communities. Every purchase directly supports tribal farmers, preserving traditional Gavran poultry breeds and sustaining rural livelihoods across Maharashtra.

---

## 📄 License

This project is proprietary software owned by **Adivasi Connect**.  
All rights reserved © 2026 Gavran Heritage.

---

<div align="center">
  <strong>Made with ❤️ for the farmers of Maharashtra</strong><br/>
  <em>आदिवासी कनेक्ट | Adivasi Connect</em>
</div>
