<div align="center">

<img src="./src/app/icon.svg" width="80" height="80" alt="EduQuest Logo" />

# EduQuest

### 🎓 India's Premier College Discovery Platform

**Discover · Compare · Apply**

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?style=for-the-badge&logo=postgresql)](https://neon.tech/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel)](https://vercel.com/)

[Live Demo](https://eduquest.vercel.app) · [Report Bug](https://github.com/your-repo/issues) · [Request Feature](https://github.com/your-repo/issues)

</div>

---

## 📖 Table of Contents

- [About the Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Reference](#-api-reference)
- [Database Schema](#-database-schema)
- [Deployment](#-deployment)
- [Contributing](#-contributing)

---

## 🚀 About the Project

EduQuest is a production-grade college discovery SaaS platform built specifically for the **Indian educational ecosystem**. It enables students to search, compare, save, and apply to universities — all in one place.

Data is sourced in **real-time** from the [College360 API](https://backend.college360.co.in), ensuring all college profiles, rankings, and placement statistics are always up to date.

### Key Highlights

- 🔍 **Live search** with auto-suggest across 5,000+ Indian universities
- 📊 **NIRF 2025 Rankings** with detailed score breakdowns
- ⚖️ **Side-by-side comparison** of up to 4 institutions
- 🔐 **Secure auth** with Google/LinkedIn OAuth + Email/Password
- 🛡️ **Admin panel** for moderation, reviews, and user management
- 📱 **Fully responsive** across mobile, tablet, and desktop

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔎 Smart Search | Real-time autocomplete with college logos via the live college API |
| 🏫 College Directory | Filterable listings by category, location, fees, and rating |
| 📄 College Details | Full institution profiles — placements, courses, rankings, reviews |
| ⚖️ Comparison Tool | Compare up to 4 universities across key metrics side-by-side |
| ❤️ Save Colleges | Authenticated users can save and track colleges in their dashboard |
| ⭐ Reviews | Students can submit and read verified college reviews |
| 🏆 NIRF Rankings | Official 2025 NIRF top-100 engineering college rankings |
| 🛠️ Admin Panel | Role-based admin interface for user/review/college moderation |
| 🌙 Dark Mode Ready | Design tokens support light and dark appearance |

---

## 🛠 Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| **Next.js 16 (App Router)** | SSR, routing, and API routes |
| **React 19** | UI component library |
| **TypeScript** | Type safety across the full stack |
| **TailwindCSS** | Utility-first styling |
| **Framer Motion** | Animations and transitions |
| **Lucide React** | Icon library |

### Backend & Database
| Technology | Purpose |
|---|---|
| **Next.js API Routes** | Serverless REST endpoints |
| **NextAuth.js (Auth.js)** | Session management and OAuth |
| **Prisma ORM** | Type-safe database access layer |
| **PostgreSQL (Neon)** | Serverless PostgreSQL database |
| **Zod** | Runtime schema validation |
| **Axios** | HTTP client for external API calls |

### External APIs
| API | Usage |
|---|---|
| **College360 API** | Live college data, search, logos, placements |
| **CloudFront CDN** | College logo and image delivery |
| **Google OAuth** | Social login |

---

## 🏛 Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                        Browser / Client                       │
│    Next.js App Router · React · TailwindCSS · Framer Motion  │
└────────────────────────┬─────────────────────────────────────┘
                         │ HTTP / RSC
┌────────────────────────▼─────────────────────────────────────┐
│                  Next.js Serverless API Routes                │
│  /api/search  /api/colleges  /api/home-data  /api/dashboard  │
│  /api/reviews  /api/save-college  /api/admin/*               │
└──────────┬──────────────────────────────────┬────────────────┘
           │ Prisma ORM                        │ Axios HTTP
┌──────────▼──────────┐             ┌──────────▼──────────────┐
│   PostgreSQL (Neon)  │             │  College360 External API │
│   Users · Colleges   │             │  /college/search         │
│   Reviews · Courses  │             │  /college/details        │
│   SavedColleges      │             │  CloudFront CDN (Images) │
└─────────────────────┘             └─────────────────────────┘
```

**Data Flow:**
- College listings and search results → fetched **live** from College360 API
- User data (saves, reviews, sessions) → persisted in **PostgreSQL via Prisma**
- Authentication → managed by **NextAuth.js** with JWT sessions
- College detail pages → hybrid: tries local DB first, falls back to live API

---

## 📁 Project Structure

```
EduQuest/
└── web/                          # Next.js application
    ├── prisma/
    │   ├── schema.prisma         # Database schema (source of truth)
    │   └── seed.ts               # Admin seed script
    ├── src/
    │   ├── app/                  # Next.js App Router pages & API
    │   │   ├── (pages)/
    │   │   │   ├── page.tsx               # Homepage with hero & search
    │   │   │   ├── colleges/page.tsx      # College directory with filters
    │   │   │   ├── university/[id]/page.tsx  # Individual college profile
    │   │   │   ├── compare/page.tsx       # College comparison tool
    │   │   │   ├── dashboard/             # User dashboard & saved colleges
    │   │   │   ├── admin/                 # Admin panel (role-gated)
    │   │   │   └── top-100-nirf-colleges-2025/  # NIRF rankings page
    │   │   └── api/
    │   │       ├── search/route.ts        # Live search autocomplete
    │   │       ├── colleges/route.ts      # College directory listing
    │   │       ├── colleges/[id]/route.ts # College detail fetcher
    │   │       ├── home-data/route.ts     # Homepage trending data
    │   │       ├── save-college/route.ts  # Save/unsave a college
    │   │       ├── reviews/route.ts       # Submit college reviews
    │   │       ├── dashboard/route.ts     # User dashboard data
    │   │       └── admin/
    │   │           ├── colleges/[id]/     # Admin: edit/delete colleges
    │   │           ├── reviews/[id]/      # Admin: approve/reject reviews
    │   │           └── users/[id]/        # Admin: manage user roles
    │   ├── components/
    │   │   ├── layout/
    │   │   │   ├── Navbar.tsx             # Responsive navbar with auth
    │   │   │   └── Footer.tsx             # Site footer
    │   │   ├── colleges/
    │   │   │   └── CollegeCard.tsx        # Reusable college card
    │   │   ├── university/
    │   │   │   └── UniversityActions.tsx  # Save/Compare/Apply buttons
    │   │   ├── dashboard/                 # Dashboard widgets
    │   │   └── providers/
    │   │       └── AuthProvider.tsx       # NextAuth session provider
    │   ├── lib/
    │   │   ├── prisma.ts          # Prisma client singleton
    │   │   ├── auth.ts            # NextAuth configuration
    │   │   ├── api-cache.ts       # Cached College360 API calls
    │   │   └── collegeHelpers.ts  # Image URL sanitization utilities
    │   └── services/
    │       └── searchService.ts   # College search logic
    ├── public/                    # Static assets
    ├── .env                       # Environment variables (not committed)
    ├── next.config.ts             # Next.js configuration
    ├── tailwind.config.ts         # TailwindCSS theme
    └── tsconfig.json              # TypeScript configuration
```

---

## ⚡ Getting Started

### Prerequisites

- **Node.js** >= 18.0.0
- **npm** or **yarn**
- A **PostgreSQL** database (we recommend [Neon](https://neon.tech) — free tier available)

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/EduQuest.git
cd EduQuest/web
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

```bash
cp .env.example .env
```

Fill in your `.env` file (see [Environment Variables](#-environment-variables) section below).

### 4. Initialize the Database

```bash
# Generate the Prisma client
npx prisma generate

# Push schema to your database (creates all tables)
npx prisma db push

# (Optional) Seed a default admin account
npx ts-node prisma/seed.ts
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> **Tip:** If you get `ENOSPC` errors on Linux, run:
> ```bash
> echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf && sudo sysctl -p
> ```

---

## 🔑 Environment Variables

Create a `.env` file in the `web/` directory with the following:

```env
# ─── Database ───────────────────────────────────────────
DATABASE_URL="postgresql://user:password@host/dbname?sslmode=require"
DIRECT_URL="postgresql://user:password@host/dbname?sslmode=require"

# ─── NextAuth ───────────────────────────────────────────
NEXTAUTH_SECRET="your-random-secret-min-32-chars"
NEXTAUTH_URL="http://localhost:3000"

# ─── OAuth Providers ────────────────────────────────────
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

LINKEDIN_CLIENT_ID="your-linkedin-client-id"
LINKEDIN_CLIENT_SECRET="your-linkedin-client-secret"

# ─── External APIs ──────────────────────────────────────
CLOUDFRONT_BASE_URL="https://dfhe5ze0n4pxu.cloudfront.net"
```

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | ✅ | Pooled Neon PostgreSQL connection string |
| `DIRECT_URL` | ✅ | Direct Neon PostgreSQL connection (for migrations) |
| `NEXTAUTH_SECRET` | ✅ | Secret for encrypting JWT sessions |
| `NEXTAUTH_URL` | ✅ | Your app's base URL |
| `GOOGLE_CLIENT_ID` | Optional | For Google OAuth login |
| `GOOGLE_CLIENT_SECRET` | Optional | For Google OAuth login |
| `CLOUDFRONT_BASE_URL` | Optional | CDN base for college images |

---

## 📡 API Reference

### Public Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/search?q={query}` | Live college search autocomplete |
| `GET` | `/api/colleges?page=1&limit=10&search=...` | Paginated college directory |
| `GET` | `/api/colleges/{id}` | Individual college detail |
| `GET` | `/api/home-data` | Homepage trending & top-ranked colleges |
| `GET` | `/api/scholarships` | Scholarship listings |
| `GET` | `/api/compare?ids=id1,id2` | Side-by-side comparison data |

### Authenticated Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/dashboard` | User's dashboard stats & saved colleges |
| `POST` | `/api/save-college` | Toggle save/unsave a college |
| `POST` | `/api/reviews` | Submit a college review |

### Admin-Only Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `PATCH` | `/api/admin/colleges/{id}` | Update college data |
| `DELETE` | `/api/admin/colleges/{id}` | Delete a college |
| `PATCH` | `/api/admin/reviews/{id}` | Approve or reject a review |
| `DELETE` | `/api/admin/reviews/{id}` | Delete a review |
| `PATCH` | `/api/admin/users/{id}` | Change user role / ban user |
| `DELETE` | `/api/admin/users/{id}` | Delete a user account |

---

## 🗄 Database Schema

```prisma
model User {
  id             String         @id @default(cuid())
  name           String?
  email          String?        @unique
  role           Role           @default(STUDENT)
  savedColleges  SavedCollege[]
  reviews        Review[]
  createdAt      DateTime       @default(now())
}

model College {
  id             String         @id @default(cuid())
  slug           String         @unique
  name           String
  city           String
  state          String
  rating         Float          @default(0)
  fees           Int            @default(0)
  nirfRank       Int?
  image          String?
  courses        Course[]
  reviews        Review[]
  savedBy        SavedCollege[]
  scholarships   Scholarship[]
  createdAt      DateTime       @default(now())
}

model Review {
  id        String       @id @default(cuid())
  rating    Int
  comment   String
  status    ReviewStatus @default(PENDING)
  userId    String
  collegeId String
  user      User         @relation(fields: [userId], references: [id])
  college   College      @relation(fields: [collegeId], references: [id])
  createdAt DateTime     @default(now())
}

model SavedCollege {
  id        String  @id @default(cuid())
  userId    String
  collegeId String
  user      User    @relation(fields: [userId], references: [id])
  college   College @relation(fields: [collegeId], references: [id])

  @@unique([userId, collegeId])
}

enum Role { STUDENT  PREMIUM  ADMIN }
enum ReviewStatus { PENDING  APPROVED  REJECTED }
```

---

## 🚢 Deployment

EduQuest is optimized for **Vercel**. One-click deploy:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/EduQuest)

### Manual Deployment Steps

1. Push your code to GitHub
2. Connect the repo to [Vercel](https://vercel.com)
3. Set **Root Directory** to `web`
4. Add all environment variables from the [`.env` section](#-environment-variables)
5. Vercel will auto-run `npm run build` and deploy

> **Important:** Prisma needs `postinstall` to generate the client. Make sure your `package.json` has:
> ```json
> "scripts": {
>   "postinstall": "prisma generate"
> }
> ```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feat/your-feature`
3. **Commit** your changes: `git commit -m "feat: add your feature"`
4. **Push** to the branch: `git push origin feat/your-feature`
5. **Open** a Pull Request

### Commit Message Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

| Prefix | Use For |
|---|---|
| `feat:` | New features |
| `fix:` | Bug fixes |
| `docs:` | Documentation only changes |
| `refactor:` | Code restructuring without feature changes |
| `style:` | Formatting, missing semicolons, etc. |
| `chore:` | Build process, dependency updates |

---

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

<div align="center">
  Made with ❤️ for Indian students
  <br />
  <a href="https://eduquest.vercel.app">eduquest.vercel.app</a>
</div>
