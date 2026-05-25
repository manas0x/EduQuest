# EduQuest Master To-Do List

This is the comprehensive project roadmap and task list for the EduQuest platform, designed to ensure a production-ready, highly dynamic experience for all users and administrators.

## 🔴 Priority 1: Core API & Dynamic College Profiles
- [x] **Dynamic Placements Section**
  - [x] Extract `collegePlacement` array from the College360 API payload.
  - [x] Render dynamic placement statistics (average package, highest package, placement rate).
  - [x] Map through `companiesLogo` to display real recruiter logos instead of hardcoded names.
- [x] **Dynamic Courses Section**
  - [x] Extract the `course` array from the API payload.
  - [x] Render a dynamic list of real courses (B.Tech, M.Tech, MBA, etc.).
  - [x] Display course-specific details: fees, seat intake, duration, and eligibility criteria.
- [x] **Real Reviews Integration**
  - [x] Extract the `review` array from the API payload.
  - [x] Render authentic student reviews with star ratings, detailed text, and reviewer names.
- [x] **Interactive Maps & Location**
  - [x] Use `addressMapUrl` or coordinates from the API to embed a real interactive map (Google Maps iframe).
  - [x] Dynamically update the campus address in the UI.

## 🟠 Priority 2: Front Page & Global Discovery
- [x] **Front Page Real Data & Images**
  - [x] Replace static homepage college grids with dynamic fetches from the database/API.
  - [x] Ensure all homepage college cards use high-quality, real imagery (via CloudFront/Wikimedia).
  - [x] Render accurate, real-time metrics (fees, placements) directly on the homepage preview cards.
- [x] **NIRF Rankings Integration**
  - [x] Fetch and display official NIRF (National Institutional Ranking Framework) rankings.
  - [x] Create a dedicated "Top Ranked Colleges" section on the homepage based on NIRF data.
  - [x] Add NIRF badges to individual college profiles to highlight national standing.

## 🟡 Priority 3: Student Tools & User Experience
- [x] **College Comparison Tool (`/compare`)**
  - [x] Build a robust `/compare` page allowing users to select 2-4 colleges.
  - [x] Render a side-by-side comparison matrix covering Fees, Rankings (NIRF), Placements, Intakes, and Reviews.
  - [x] Implement an autocomplete search bar within the compare tool to easily fetch and add colleges.
- [x] **Scholarships Portal (`/scholarships`)**
  - [x] Build a dedicated `/scholarships` page.
  - [x] Create a Prisma schema for `Scholarship` data.
  - [x] Allow users to filter active scholarships by eligibility, grant amount, deadlines, and state/country.
- [x] **User Profile & Saved Colleges**
  - [x] Implement full NextAuth.js authentication (Google, GitHub, Credentials).
  - [x] Build the User Dashboard (`/profile` or `/dashboard`).
  - [x] Connect the "Save" (heart) button to the database so users can curate a "Saved Colleges" list.
  - [x] Display saved colleges in the dashboard with real-time status tracking.
- [x] **Request Info & Lead Generation**
  - [x] Connect the "Apply Now" and "Request Info" buttons to a functional Lead Form modal.
  - [x] Validate user input (Name, Email, Phone, Intended Major) before submission.
  - [x] Store leads in the database and integrate an email notification system for admins.

## 🟢 Priority 4: Admin Dashboard & Platform Management
- [x] **"Admin Everything" - Comprehensive Admin Panel**
  - [x] Create a secure, role-based `/admin` route strictly for administrators.
  - [x] **College Management:** CRUD interface to manually add, edit, or delete college entries in the database.
  - [x] **User Management:** View all registered students, manage their data, or ban accounts.
  - [x] **Lead Management:** View, export (CSV/Excel), and process all "Request Info" student inquiries.
  - [x] **Review Moderation:** Approve, edit, or reject user-submitted college reviews to prevent spam.
  - [x] **Analytics Dashboard:** Visualize platform traffic, most popular colleges, and lead conversion rates using charts.

## 🔵 Priority 5: Performance & Infrastructure
- [x] **Server-Side Caching:** Implement Next.js `unstable_cache` or Redis to cache external College360 API responses and prevent rate-limiting.
- [x] **SEO Optimization:** Generate dynamic OpenGraph tags, structured JSON-LD data, and robust meta descriptions for all university profiles.
- [x] **Database Indexing:** Ensure PostgreSQL (Neon) is properly indexed on heavily queried fields like `slug`, `city`, and `rating`.

## 🟣 Priority 6: UI Polish & New Features
- [x] **Top 100 NIRF Page:** Create a new page for top 100 NIRF colleges in India (2025) and list it in the navigation bar.
- [x] **URL & API Consistency:** Standardize university/college URL structures to include the correct dynamic IDs.
- [x] **Search UI Polish:** Enhance the global search dropdown to include college logos and improved styling.
- [x] **College Directory Filters:** Implement fully functional filters (location, rating) on the main `/colleges` page.
- [x] **General UI Fixes:** Fix rendering bugs and inconsistencies across the application.
- [x] **NIRF Logo Fixes:** Validate and fix invalid logo URLs for all colleges listed on the NIRF rankings page.
- [x] **College Directory Filters Polish:** Ensure all filter criteria (category, fees, location, rating) on the `/colleges` page work perfectly with the backend API.
- [x] remove mock data from college listed page and get data from the api
- [ ] fix the mobile view
- [x] fix saved is not showing in user dashbaord 
- [ ] add admin panel for updating college data
- [ ] fix the ranking
- [x] fix the images of the college and fix path of the cloudfront images
- [x] fix the admin panel update college data 
- [x] fix image of front page class="w-full h-full object-cover"
