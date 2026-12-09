# FitHub — SaaS Gym Management & Fitness App

![FitHub Banner](https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80)

**FitHub** is a modern, full-stack multi-tenant SaaS platform connecting **Gym Owners**, **Personal Trainers**, and **Members**. Built with Next.js 16 (App Router), Tailwind CSS, Shadcn UI, Recharts, Prisma ORM, PostgreSQL, and NextAuth.js.

---

## 🌟 Core Features by Role

### 👑 1. Gym Owner / Admin Dashboard
- **Revenue & Membership Analytics**: Real-time stats for active members, monthly revenue, trainer performance, and expiring subscriptions with interactive Recharts.
- **Subscription Plans Management**: Create and configure custom subscription tiers (Basic, Premium, Elite) with duration, pricing, and feature highlights.
- **Member & Subscription Approval**: Review and activate new membership requests.
- **Trainer Management**: Add, view, and assign trainers to gyms and members.

### 🏋️ 2. Personal Trainer Dashboard
- **Assigned Members Overview**: View all trainees, their current vs target weights, and weekly completion rates.
- **Interactive Workout Builder**: Drag-and-drop / row-based builder to create customized daily and weekly routines (Sets, Reps, Weight, Rest Time, Coach Notes).
- **Exercise Library**: Pre-built searchable exercise catalog covering Chest, Back, Legs, Shoulders, Arms, and Cardio.

### 🏃 3. Member Dashboard & Fitness Tracker
- **Gym Marketplace**: Browse gyms by city/location, view amenities, ratings, and request subscriptions.
- **Personal Workout Schedule**: Tabbed day-by-day workout plan with interactive completion checkboxes and progress ring.
- **Interactive Weight & Body Fat Tracker**: Real-time progress chart using Recharts with target weight reference lines.
- **Built-in Calculators**: Automatic BMI (Body Mass Index) with visual health scale + Daily Caloric Need calculator (Harris-Benedict formula).
- **Subscription Status**: Days remaining countdown and subscription renewal history.

---

## 🌍 Multilingual & RTL Support
FitHub includes built-in real-time language switching:
- 🇬🇧 **English** (LTR)
- 🇮🇶 **العربية** (RTL with full bidirectional layout adjustments)
- 🇹🇷 **Türkçe** (LTR)

---

## 🛠️ Tech Stack & Cloud Architecture

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16 (App Router) + React 19 + TypeScript |
| **Styling & UI** | Tailwind CSS + Shadcn UI tokens + Glassmorphism Dark Theme |
| **Charts** | Recharts (AreaChart, BarChart) |
| **Icons** | Lucide React |
| **ORM** | Prisma ORM v6 |
| **Database** | PostgreSQL (Azure Database for PostgreSQL / Local / Docker) |
| **Auth** | NextAuth.js v5 (Auth.js) with JWT & Role-Based Access Control |
| **Validation** | Zod schemas |

---

## ☁️ Azure Cloud Deployment Guide (Free Student Credit $100)

FitHub is designed to be hosted 100% within the **Microsoft Azure for Students** $100 free credit tier without requiring a credit card:

### 1. Azure Database for PostgreSQL (Flexible Server)
1. Go to [Azure Portal](https://portal.azure.com).
2. Create **Azure Database for PostgreSQL Flexible Server**:
   - Compute tier: **Burstable B1ms** (lowest cost, easily covered by credit).
   - Configure Firewall: Check *Allow public access from any Azure service within Azure to this server*.
3. Copy the connection string to `.env`:
   ```env
   DATABASE_URL="postgresql://<username>:<password>@<server-name>.postgres.database.azure.com:5432/fithub?sslmode=require"
   ```

### 2. Azure App Service (Web App)
1. Create a **Web App** with Node.js 20/22 runtime.
2. Under **Configuration > Application Settings**, add:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET` (generate with `openssl rand -base64 32`)
   - `NEXTAUTH_URL` (your `https://<app-name>.azurewebsites.net`)
3. Connect GitHub repository for automated CI/CD deployment via GitHub Actions.

### 3. Azure Blob Storage (Profile & Workout Media)
1. Create a **Storage Account** (Standard LRS).
2. Create a container named `fithub-uploads` with public blob read access.
3. Add `AZURE_STORAGE_CONNECTION_STRING` to your App Service settings.

---

## 🐳 DigitalOcean Droplet Migration (Alternative $200 Credit)

If migrating to DigitalOcean:
```bash
# Build and run with Docker
docker build -t fithub-app .
docker run -p 3000:3000 --env-file .env fithub-app
```

---

## 🚀 Quick Start (Local Development)

### 1. Clone & Install Dependencies
```bash
git clone <repo-url>
cd gym
npm install
```

### 2. Environment Variables
Create `.env` file from `.env.example`:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/fithub?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="fithub-super-secret-key"
```

### 3. Generate Prisma Client & Push Schema
```bash
npx prisma generate
npx prisma db push
npx tsx prisma/seed.ts
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 Demo Accounts (Seeded)

| Role | Email | Password |
|---|---|---|
| 👑 **Admin (Gym Owner)** | `admin@fithub.com` | `password123` |
| 🏋️ **Trainer** | `trainer@fithub.com` | `password123` |
| 🏃 **Member** | `member@fithub.com` | `password123` |

*(You can also use the live Demo Role Switcher directly inside the application header/sidebar to preview all dashboards instantly).*

---

## 📂 Project Structure

```
gym/
├── prisma/
│   ├── schema.prisma          # PostgreSQL models & relations
│   └── seed.ts                # Database seeder
├── src/
│   ├── actions/               # Server Actions (Auth, Gym, Workout, Weight, Subscriptions)
│   ├── app/
│   │   ├── api/auth/          # NextAuth route handlers
│   │   ├── globals.css        # Dark fitness theme with glassmorphism & gradients
│   │   ├── layout.tsx         # Root layout with Inter font & i18n
│   │   └── page.tsx           # App entrypoint orchestrating pages
│   ├── components/
│   │   ├── dashboards/        # Admin, Trainer, and Member dashboards
│   │   ├── layout/            # Sidebar, mobile navigation, header
│   │   ├── pages/             # Workouts, Progress, Gyms, Workout Builder, Admin sub-pages
│   │   └── providers/         # AuthProvider & LocaleProvider (EN, AR, TR)
│   └── lib/
│       ├── auth.ts            # NextAuth configuration
│       ├── i18n.ts            # Translation dictionaries (English, Arabic, Turkish)
│       ├── mock-data.ts       # Instant preview demo data
│       ├── prisma.ts          # Prisma client singleton
│       ├── utils.ts           # BMI, Calorie, and Date helpers
│       └── validators.ts      # Zod validation schemas
├── .env.example
├── package.json
└── tsconfig.json
```

---

## 📄 License
MIT License © 2026 FitHub.
