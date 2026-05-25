# 🛡️ EduQuest Administrator Guide

Welcome to the EduQuest Administrative Management Suite. This guide provides comprehensive instructions on how to access, manage, and optimize the platform.

---

## 🔑 1. Getting Started: How to Login as Admin

For security reasons, the "Admin" role cannot be selected via the public registration form. There are two ways to set up an administrator account:

### Method A: Using the Seed Script (Recommended for Dev)
We have provided a default admin account in our database seed file.
1. Run the seed command:
   ```bash
   cd web
   npx prisma db seed
   ```
2. **Default Admin Credentials:**
   - **Email:** `admin@eduquest.in`
   - **Password:** `admin123`

### Method B: Promoting an Existing User via Database
If you already have a registered account and want to make it an admin:
1. Open your database (e.g., via Prisma Studio):
   ```bash
   npx prisma studio
   ```
2. Find your user in the `User` table.
3. Change the `role` field from `USER` to `ADMIN`.
4. Save the changes.

---

## 🚀 2. Accessing the Admin Dashboard

Once logged in with an Admin account:
1. Click on your profile/avatar in the Navbar.
2. Select **"Admin Panel"** from the dropdown, or navigate directly to:
   `http://localhost:3000/admin`

---

## 📊 3. Dashboard Features Overview

### 📈 Platform Overview (Home)
- **Stats Grid:** Real-time counters for Total Users, Colleges, Applications, Reviews, and Student Leads.
- **Recent Signups:** A quick look at the latest 5 students who joined the platform.
- **Student Inquiries:** The most recent "Request Info" submissions from students.

### 🏫 College Management
The core of EduQuest. Use this tab to maintain institutional data.
- **Search:** Quickly find any college by name, city, or state.
- **Add College:** Click the "+ Add College" button to open a dynamic form.
  - *Tip:* The "Slug" is automatically generated from the name but can be customized for SEO.
- **Edit/Delete:** Use the blue pencil icon to update institutional details (fees, NIRF rank, etc.) or the red trash icon to remove a profile.

### 👥 User Management
Control who has access to the platform.
- **Promote Admins:** Toggle a user's role between `USER` and `ADMIN` using the shield icon.
- **Ban Users:** Click the ban icon to revoke a user's access if they violate platform terms.
- **Delete Account:** Irreversibly remove a user profile and all their associated data.

### 💬 Review Moderation
Ensure the quality and authenticity of student feedback.
- **Approval Workflow:** New reviews appear as `PENDING`.
- **Approve:** Clicking the green checkmark makes the review visible on the college profile and **automatically recalculates** the college's average rating.
- **Reject:** Use the red "X" to hide spam or inappropriate content.

### 📧 Lead Management (Student Inquiries)
Process inquiries from prospective students.
- **Student Details:** View name, email, phone number, and intended major for every lead.
- **Export to CSV:** Click the "Export CSV" button to download all student inquiries into an Excel-compatible format for your admission team.

---

## ⚡ 4. Performance & Infrastructure

### 🧊 Server-Side Caching
To ensure lightning-fast load times and protect against rate-limiting from external APIs (College360, Wikipedia), EduQuest uses a robust caching layer located in `src/lib/api-cache.ts`.

- **Automatic Revalidation:** Most API data (college details, search results) is cached for **24 hours**.
- **Wikipedia Data:** Institutional background info is cached for **7 days**.
- **Manual Refresh:** If you need to force a cache refresh, you can update the `tags` in the fetch calls or wait for the revalidation period to expire.

---

## 🛠️ 5. Technical Troubleshooting

### Hydration Errors
If you see "Hydration failed" warnings in the console, it is likely due to the `UniversityActions` component. We have implemented a `mounted` state fix to ensure that browser-only data (like the comparison list) doesn't conflict with server-side rendering.

### Turbopack Fixes
If the development server crashes with a "Fatal" error:
1. Ensure you are not using `unstable_cache` for external fetch calls in this environment.
2. Check your system's `inotify` watch limits:
   ```bash
   cat /proc/sys/fs/inotify/max_user_watches
   ```
   If it's low, increase it to `524288`.

---

## 📞 Support
For technical issues or feature requests, please contact the development team via the internal GitHub repository.
