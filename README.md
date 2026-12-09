# FitHub — منصة إدارة النوادي الرياضية

FitHub is a gym platform for **gym owners**, **trainers** and **members**. It has a public website, an online subscription flow, and a separate dashboard for each role. The interface is in Arabic (default), English and Turkish, with full right-to-left support.

## Features

**Public website**
- Home page, gym directory with search and city filter, and a page for each gym (plans, trainers, amenities, contact form)
- BMI and daily-calorie calculators, plus About and Contact pages
- Language switcher (العربية / English / Türkçe)

**Member**
- Request a subscription to a plan and cancel the request while it is pending
- See the weekly workout program from their trainer and tick off exercises
- Log weight and see a progress chart with BMI
- See remaining subscription time

**Trainer**
- List of trainees with weekly completion % and latest weight
- Workout builder: choose a trainee and a day, then add exercises from the library or write custom ones (sets, reps, weight, rest, notes)

**Gym owner**
- Overview: active members, monthly revenue, revenue chart, and subscriptions about to expire
- Approve or reject subscription requests (remaining time carries over on renewal)
- Manage members, assign them to trainers, and add or remove trainers
- Create, edit, hide and delete subscription plans
- Edit gym details (image, hours, amenities)
- Inbox for contact messages from the website

## Tech stack

- Next.js 16 (App Router, Server Actions), React 19 and Tailwind CSS v4
- Prisma with PostgreSQL (Neon, Vercel Postgres, Supabase, or any PostgreSQL server)
- Built-in login with an HMAC-signed session cookie and bcrypt-hashed passwords
- Recharts for charts and Zod for validation

## Setup

Requirements: Node.js 20 or newer, and a PostgreSQL database. Neon's free plan is enough.

Copy `.env.example` to `.env` and fill in `DATABASE_URL` and `AUTH_SECRET`.

```powershell
npm install
```

```powershell
npm run setup
```

```powershell
npm run dev
```

Then open http://localhost:3000.

`npm run setup` creates the tables and loads the demo data. To wipe it and start over:

```powershell
npm run db:reset
```

### Environment variables (`.env`)

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string |
| `AUTH_SECRET` | Random string, at least 32 characters, used to sign sessions. **Change it in production** |

See `.env.example`.

## Demo accounts

All demo accounts use the password `password123`.

| Role | Email |
| --- | --- |
| Gym owner (Iron Paradise) | admin@fithub.com |
| Trainer | trainer@fithub.com |
| Member | member@fithub.com |

The login page also has quick-login buttons for these accounts.

## Moving to production

1. In Vercel → project → **Storage**, create a **Neon** (Postgres) database and connect it to the project. This sets `DATABASE_URL` for you.
2. In **Settings → Environment Variables**, add `AUTH_SECRET` with a long random value.
3. Redeploy. On Vercel the `vercel-build` script creates or updates the tables (`prisma db push`) and loads the demo data when the database is empty. It never wipes existing data.
4. To run the project locally against the same database, put that `DATABASE_URL` in your local `.env`.
5. Remove or change the demo accounts after the first run.

## Replace before launch

- Contact email and phone (`hello@fithub.app` and `+964 770 000 0000`) in `src/components/site/footer.tsx` and `src/app/(site)/contact/page.tsx`
- Testimonials and site copy in `src/lib/i18n/{ar,en,tr}.ts`
- Site images in `src/lib/images.ts`. Images must show men or empty gyms only

## Project structure

```
prisma/            schema + seed data
src/actions/       Server Actions (auth, member, trainer, admin, profile, contact)
src/app/(site)/    public website
src/app/(auth)/    login and registration
src/app/dashboard/ dashboards for each role
src/components/    UI components
src/lib/           session, data access, validation, translations, helpers
```
