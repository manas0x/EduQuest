# Software Requirements Specification (SRS)
## EduQuest — India's College Discovery Platform

**Version:** 2.0  
**Date:** May 2026  
**Status:** Active

---

## 1. Introduction

### 1.1 Purpose
This document outlines the complete software requirements for **EduQuest**, a production-grade college discovery SaaS platform. It serves as the technical contract between stakeholders, defining what the system does and how it behaves.

### 1.2 Scope
EduQuest provides tools for Indian students to:
- Discover and browse universities using live, real-time data
- Compare institutions on academic, financial, and placement metrics
- Save, track, and manage college applications from a personalized dashboard
- Submit and read verified student reviews

### 1.3 Definitions

| Term | Definition |
|---|---|
| **College360 API** | External third-party API providing live Indian college data |
| **NIRF** | National Institutional Ranking Framework — India's official college ranking body |
| **SSR** | Server-Side Rendering — pages rendered on the server before sending to browser |
| **JWT** | JSON Web Token — used for stateless authentication sessions |
| **CDN** | Content Delivery Network — used to serve college logos from CloudFront |

---

## 2. Overall System Description

### 2.1 Product Perspective
EduQuest replaces a fragmented set of static educational information sites with a single, cohesive platform. It integrates live external API data with a user-specific PostgreSQL database to create a personalized discovery experience.

```
┌─────────────────────────────────────────────────────────────┐
│                       EduQuest Platform                      │
│                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │   Discovery   │  │  Comparison  │  │    Dashboard     │  │
│  │   & Search    │  │    Engine    │  │  & Application   │  │
│  └──────────────┘  └──────────────┘  └──────────────────┘  │
│                           │                                  │
│            ┌──────────────┴──────────────┐                  │
│            │     Next.js API Layer        │                  │
│            └──────────┬──────────────────┘                  │
│                       │                                      │
│        ┌──────────────┴──────────────────┐                  │
│        │              │                  │                   │
│   PostgreSQL    College360 API     CloudFront CDN            │
│   (User Data)   (Live Colleges)   (Images/Logos)            │
└─────────────────────────────────────────────────────────────┘
```

### 2.2 User Classes

| User Class | Description | Access Level |
|---|---|---|
| **Guest** | Unauthenticated visitor | Browse only — no saves or reviews |
| **Student** | Registered user | Full discovery, saves, reviews, dashboard |
| **Premium Student** | Paid tier user | Priority counseling and advanced filters |
| **Administrator** | Platform staff | Full CRUD on colleges, users, reviews |

---

## 3. System Features

### 3.1 Authentication & Authorization

**3.1.1 Requirements**
- REQ-AUTH-01: Users must be able to register with Email/Password
- REQ-AUTH-02: Users must be able to sign in with Google OAuth
- REQ-AUTH-03: Users must be able to sign in with LinkedIn OAuth
- REQ-AUTH-04: Sessions must be managed via NextAuth.js with JWT tokens
- REQ-AUTH-05: The `ADMIN` role cannot be self-assigned — must be set via database
- REQ-AUTH-06: All protected API routes must validate session and role before processing

**3.1.2 Role-Based Access**

| Route Pattern | GUEST | STUDENT | ADMIN |
|---|---|---|---|
| `GET /api/colleges*` | ✅ | ✅ | ✅ |
| `POST /api/save-college` | ❌ | ✅ | ✅ |
| `POST /api/reviews` | ❌ | ✅ | ✅ |
| `GET /api/dashboard` | ❌ | ✅ | ✅ |
| `/admin/*` | ❌ | ❌ | ✅ |

---

### 3.2 College Discovery Engine

**3.2.1 Requirements**
- REQ-DISC-01: Live search must return results within 500ms using the College360 API
- REQ-DISC-02: The college directory must support pagination (10 per page)
- REQ-DISC-03: Filtering must be supported by: category, location, fees range, and rating
- REQ-DISC-04: College card must display: name, city, rating, logo, and fees
- REQ-DISC-05: College data must be fetched in real-time — no hardcoded static lists
- REQ-DISC-06: If the College360 API is unavailable, the system must gracefully degrade

**3.2.2 Data Sources**

| Data Type | Source | Fallback |
|---|---|---|
| College list | College360 Search API | Empty state with error message |
| College detail | College360 Detail API | Prisma local database |
| College logo | CloudFront CDN | University initial avatar |
| Rankings | College360 API (NIRF field) | null (badge hidden) |

---

### 3.3 College Comparison Tool

**3.3.1 Requirements**
- REQ-COMP-01: Users may compare up to **4** institutions simultaneously
- REQ-COMP-02: Comparison list is persisted in `localStorage` (no login required)
- REQ-COMP-03: Comparison metrics must include: fees, placement rate, rating, NIRF rank, location
- REQ-COMP-04: The UI must highlight the best value for each metric automatically
- REQ-COMP-05: Comparison page must be shareable via URL

---

### 3.4 Student Dashboard

**3.4.1 Requirements**
- REQ-DASH-01: Dashboard must show count of saved colleges and reviews submitted
- REQ-DASH-02: Saved colleges must be rendered as cards linking to the college profile
- REQ-DASH-03: Saving a college must be an authenticated operation (redirect to login if guest)
- REQ-DASH-04: The save/unsave toggle must optimistically update the UI without a page reload
- REQ-DASH-05: Profile completion percentage must be displayed

---

### 3.5 Admin Panel

**3.5.1 Requirements**
- REQ-ADMIN-01: The admin panel must be accessible only to users with `Role = ADMIN`
- REQ-ADMIN-02: Admins can view, edit, and delete college records
- REQ-ADMIN-03: Admins can approve or reject pending student reviews
- REQ-ADMIN-04: Admins can change a user's role or ban a user
- REQ-ADMIN-05: All admin API endpoints must validate the session role on the server — client-side checks alone are not sufficient

---

### 3.6 NIRF Rankings Page

**3.6.1 Requirements**
- REQ-NIRF-01: Must display the official NIRF 2025 Engineering ranking of top institutions
- REQ-NIRF-02: Each entry must link to the full college profile page
- REQ-NIRF-03: Top 3 ranks must be visually distinguished (gold badge)
- REQ-NIRF-04: Page must be server-rendered (SSR) for SEO

---

## 4. External Interface Requirements

### 4.1 User Interface
- **Framework:** React 19 within Next.js App Router
- **Styling:** TailwindCSS with a custom design token system
- **Animations:** Framer Motion for page transitions and micro-interactions
- **Responsive Breakpoints:** Mobile (< 768px), Tablet (768px–1024px), Desktop (> 1024px)
- **Accessibility:** All interactive elements must have descriptive labels and keyboard navigation

### 4.2 External API Interfaces

**College360 API**

| Endpoint | Usage |
|---|---|
| `GET /college/search/?search={q}` | Power the search and directory |
| `GET /college/{url}/details/{seriesId}` | Fetch full college detail pages |

**CloudFront CDN**
- Base URL: `https://dfhe5ze0n4pxu.cloudfront.net`
- Used for serving college logos and background images
- Images must be validated: if a URL already contains `https://`, the base URL must not be prepended again

---

## 5. Non-Functional Requirements

### 5.1 Performance

| Metric | Target |
|---|---|
| Homepage initial load | < 2.5s (LCP) |
| Search autocomplete response | < 500ms |
| College detail page load | < 3s |
| API route response time | < 1s (p95) |

### 5.2 Reliability
- The system must degrade gracefully when the external College360 API is unavailable
- Database connection must use connection pooling (Neon serverless driver)
- File watcher limits on Linux must be configured: `fs.inotify.max_user_watches=524288`

### 5.3 Security
- All passwords must be hashed with `bcrypt` before storage
- API routes must enforce authentication server-side, never relying on client claims
- Environment variables must never be exposed to the client bundle
- Input validation via `Zod` schemas on all mutation endpoints

### 5.4 Scalability
- The architecture must support growth from hundreds to hundreds of thousands of users
- External API calls must be cached where appropriate using Next.js `unstable_cache`
- Database queries must be indexed on frequently filtered fields (`slug`, `city`, `state`, `rating`)

### 5.5 SEO
- All public pages must have unique `<title>` and `<meta description>` tags
- College detail pages must use server-side rendering (not client-only)
- OpenGraph tags must be set for social media link previews
- Structured data (`JSON-LD`) should be added to college profile pages

---

## 6. Constraints

- The platform is exclusively designed for the **Indian educational market**
- Live college data is dependent on the availability of the **College360 API**
- Authentication sessions expire and require re-login — no "remember me" beyond JWT expiry

---

## 7. Change Log

| Version | Date | Changes |
|---|---|---|
| 1.0 | Early 2026 | Initial draft with mock data architecture |
| 2.0 | May 2026 | Migrated to live College360 API; removed all mock data; added CloudFront image handling; admin panel CRUD; mobile responsiveness |
