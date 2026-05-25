# EduQuest - College Discovery SaaS Platform

EduQuest is a production-grade, Next.js 15 powered college discovery platform built specifically for the Indian educational ecosystem.

## Tech Stack

- **Frontend:** Next.js 15, React, TypeScript, TailwindCSS, Framer Motion
- **Backend:** Next.js API Routes (Serverless), NextAuth.js (Auth.js)
- **Database:** PostgreSQL (hosted on Neon)
- **ORM:** Prisma
- **Validation:** Zod
- **State Management:** Zustand

## Architecture

The project follows a modern, scalable enterprise architecture:
- `src/app/api`: Serverless REST API endpoints handling DB interactions.
- `src/lib`: Core configurations (Prisma client, NextAuth configuration).
- `src/services`: External integrations (e.g., live data fetched from College360 API for real-time search and directory).
- `prisma/schema.prisma`: The single source of truth for database modeling.

## Getting Started

### 1. Environment Setup
Copy the `.env.example` file to `.env` and fill in your Neon PostgreSQL database credentials and NextAuth secret.

```bash
cp .env.example .env
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Database Setup (Prisma)
Run the following commands to initialize the database schema. The college data is fetched dynamically via the College360 API so seeding is no longer required.

```bash
npx prisma generate
npx prisma db push
```

### 4. Admin Access
To access the administrative management suite, you must use an account with the `ADMIN` role. 

- **Default Admin Account:**
  - Run `npx prisma db seed` to create the default admin user.
  - **Email:** `admin@eduquest.in`
  - **Password:** `admin123`
  - **URL:** `http://localhost:3000/admin`

For more details on managing the platform, see the [**Administrator Guide (ADMIN_GUIDE.md)**](./ADMIN_GUIDE.md).

### 5. Run the Development Server
```bash
npm run dev
```
Navigate to `http://localhost:3000`.

## Deployment

This application is fully optimized for deployment on Vercel. 
Ensure you set the `DATABASE_URL`, `DIRECT_URL`, and `NEXTAUTH_SECRET` environment variables in your Vercel project settings before deploying. Prisma generates its client during the build process automatically.
