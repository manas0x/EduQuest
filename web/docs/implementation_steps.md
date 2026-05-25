# EduQuest Implementation Journey: Challenges & Solutions

This document outlines the step-by-step process of building and refining the EduQuest platform, focusing on the specific challenges encountered and how they were resolved.

## Phase 1: Dynamic Profiles & External API Integration

**The Goal:** Transform static, hardcoded college pages into dynamic, data-driven profiles using real data from the College360 API.

**The Challenge:** 
*   The external API payload was complex and deeply nested. 
*   Crucial data points like "NIRF Ranking" and "Establishment Year" weren't in dedicated fields but were buried inside a generic `type` array as strings (e.g., `"type": "NIRF Rank 1th (Overall)"`).
*   Images and logos required specific base URLs (`https://dfhe5ze0n4pxu.cloudfront.net/`) to render correctly.

**The Solution:**
1.  **Smarter Parsing:** We implemented robust mapping logic in `/api/search` and the `/university/[id]` page. We used array methods (`.find()`) combined with Regular Expressions (`.match(/\d+/)`) to extract the numeric values from the string-based `type` array.
2.  **Fallback Mechanisms:** We built a resilient system that first checks our local Prisma database. If a college isn't found locally, it dynamically parses the URL slug and attempts to fetch it from the external APIs, ensuring the platform always has data to show.
3.  **Data Normalization:** We normalized the ratings (converting out of 10 to out of 5) and ensured all external image paths were correctly prefixed with the CloudFront URL.

## Phase 2: Building the "Compare" Tool

**The Goal:** Create a side-by-side comparison matrix for up to 4 universities.

**The Challenge:**
*   State management: How do we keep track of selected colleges across different pages (e.g., adding from the university page and viewing on the compare page)?
*   Data consistency: Ensuring the data structures matched between locally stored colleges and dynamically fetched external colleges.

**The Solution:**
1.  **LocalStorage Integration:** We utilized browser `localStorage` (`compareColleges`) to persist the selected college IDs. This allows users to browse the site, add colleges to their "Compare List" via the `UniversityActions` component, and then navigate to `/compare` without losing their selections.
2.  **Client-Side Hydration:** The `/compare` page reads the `localStorage` on mount (`useEffect`) and uses `Promise.all` to fetch the full details for all selected colleges simultaneously via the `/api/colleges/[id]` endpoint.
3.  **Dynamic Rendering:** We built a flexible HTML table that dynamically maps over the selected colleges, handling empty states elegantly and explicitly highlighting the "Best Value" (e.g., highest NIRF rank, highest placement rate).

## Phase 3: The "Request Info" Lead Generation System

**The Goal:** Allow users to request information from universities, creating actionable "Leads" for administrators.

**The Challenge:**
*   **UX Friction:** We wanted to avoid forcing logged-in users to re-type their name and email every time they requested info.
*   **Database Constraints:** We needed to ensure leads could be submitted by both authenticated users (linked to their `userId`) and guests (no `userId`).

**The Solution:**
1.  **Schema Update:** We updated the `schema.prisma` file to include a `Lead` model with an optional `userId` relation. We ran a Prisma migration (`npx prisma db push --accept-data-loss` due to development environment constraints) to sync the database.
2.  **Context-Aware Form:** We utilized NextAuth's `useSession` hook within the `LeadForm` component. If a user is logged in, the form hides the generic contact fields, auto-populates the data in the background, and only asks for the `Intended Major`. 
3.  **Admin Visibility:** We updated the Admin Dashboard (`/admin`) to fetch the `leadCount` and list `recentLeads`, providing immediate visibility into student interest.

## Phase 4: Homepage Data Overhaul

**The Goal:** Replace all static "demo" data on the homepage with real, trending data from the College360 APIs.

**The Challenge:**
*   The "Trending Universities" required a specific API endpoint that filters by course type (`/trending-college-by-course-type/?courseType=...`).
*   The "Explore by Program" required sending a complex POST payload containing an array of course names to receive accurate college counts.

**The Solution:**
1.  **Targeted API Calls:** We updated the `fetchTrending` function to hit the exact endpoint provided (`.../trending-college-by-course-type/?courseType=660c307178111b151bddbd21`), ensuring the data reflected actual trending engineering (B.Tech) institutions.
2.  **POST Request Integration:** We implemented `fetchCourses` using `axios.post` to send the required payload. We then sorted the response by `collegeCount` to dynamically display the most popular programs (like B.Tech, MBA, MCA) along with their true college counts and representative icons.
3.  **Routing Fix:** We resolved a critical routing bug where links in the `/colleges` directory were incorrectly pointing to `/colleges/[id]` instead of the unified `/university/[slug]` structure, ensuring seamless navigation.

## Summary

By methodically replacing hardcoded components with dynamic API integrations, implementing persistent local storage for tools, and ensuring the UI reacts intelligently to user authentication states, EduQuest has transformed from a static prototype into a robust, data-driven platform.
