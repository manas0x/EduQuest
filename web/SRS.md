# Software Requirements Specification (SRS) for EduQuest

## 1. Introduction
### 1.1 Purpose
The purpose of this document is to outline the requirements for the EduQuest application, a modern platform designed to simplify the college discovery, comparison, and application process for students. 

### 1.2 Scope
EduQuest is a full-stack SaaS application providing tools for students to browse universities, compare them on various metrics, and track their application progress through a personalized dashboard.

## 2. Overall Description
### 2.1 Product Perspective
EduQuest replaces an existing array of disconnected static UI prototypes with a cohesive, production-grade Next.js 15 application. It utilizes a PostgreSQL database via Prisma for state persistence and NextAuth.js for user management.

### 2.2 User Classes and Characteristics
- **Students (Applicants):** Primary users browsing colleges, comparing options, saving favorites, and tracking applications.
- **Premium Students:** Users paying for premium features like priority counseling.
- **Administrators:** Staff managing the database of universities and moderation of reviews.

## 3. System Features
### 3.1 Authentication & Authorization
- Users must be able to sign up, log in, and reset their passwords.
- NextAuth.js will handle sessions.
- OAuth (Google, LinkedIn) and Email/Password flows must be supported.

### 3.2 College Discovery Engine
- Search and filter colleges by category (Engineering, MBA, Medical, etc.), location, fees, and rating.
- Utilizes live, real-time data integration (e.g., via College360 API) to ensure college details and statistics are always up to date.
- College cards display key information and tags.
- Detailed university pages showing placements, history, courses, facilities, and contact details.

### 3.3 College Comparison Tool
- Side-by-side comparison of multiple universities.
- Metrics include Financials (Tuition & Fees) and Outcomes (Placement Rate).
- Toggle to automatically highlight the best value across compared metrics.

### 3.4 Student Dashboard
- Overview of profile completion and activity.
- Quick statistics for saved colleges and active applications.
- History of recent searches.
- Direct links to resume in-progress applications or view saved colleges.

## 4. External Interface Requirements
### 4.1 User Interfaces
- **Framework:** React within Next.js (App Router).
- **Styling:** TailwindCSS with a customized theme adhering to the established EduQuest brand design system.
- Responsive design ensuring compatibility across mobile, tablet, and desktop devices.

### 4.2 Software Interfaces
- **Database:** PostgreSQL accessed via Prisma ORM.
- **State Management:** Zustand for client-side cross-component state synchronization.
- **External Auth:** Integration with Google and LinkedIn OAuth providers.

## 5. Non-Functional Requirements
### 5.1 Performance
- Fast page loads leveraging Next.js server-side rendering (SSR) and static site generation (SSG) where appropriate.

### 5.2 Maintainability
- Scalable folder structure using features-first or module-based organization.
- Comprehensive use of TypeScript for type safety.

### 5.3 Scalability
- The architecture must support an increasing number of universities and active concurrent students without significant degradation in response time.
