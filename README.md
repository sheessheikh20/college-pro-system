# CollegePro — College Management System

A modern, responsive, frontend-only **College Management System** built with HTML5, CSS3, and Vanilla JavaScript.

### Live Deployments & Links
- **Vercel (Primary):** https://college-pro-system.vercel.app
- **GitHub Pages (Mirror):** https://sheessheikh20.github.io/college-pro-system/
- **YouTube Demo:** https://www.youtube.com/watch?v=02HngakLNLE
- **Task / Blog Submission:** https://www.freeinternships.in/blog/college-management-system-das015057
- **Task Portal:** https://www.freeinternships.in/blog/

---

## Project Overview

**CollegePro** is a responsive, frontend-only College Management System built with **HTML5**, **CSS3**, and **Vanilla JavaScript** (no backend database required). All data is managed in JavaScript arrays/objects and persisted automatically in the browser's `localStorage`.

### Color Palette & Design
- **Primary Blue:** `#1A56DB`
- **Surface White:** `#FFFFFF`
- **Light Blue Accent:** `#DBEAFE`
- **Theme:** Light & Dark Mode toggle (persisted in `localStorage`)

---

## Implemented Modules & Features

### Core Features
1. **Dashboard** — Real-time KPI cards (Total Students, Faculty, Active Courses, Avg. Attendance), Department enrollment bar chart, Student status breakdown, Recent Enrollments table, Notice Board, and Academic Event Calendar.
2. **Student Management** — Full CRUD (Enroll, Edit, Delete), search by name/email/ID, filter by department and status (`Active`, `Enrolled`, `Graduated`, `On Leave`, `Dropped`).
3. **Faculty Management** — Full CRUD, search & department filter, qualification tracking, and auto-linked assigned courses.
4. **Course Management** — Create, edit, and delete courses, assign faculty members, credits, and schedules.
5. **Department Management** — Manage departments, heads, established years, descriptions, and live student/faculty/course counts.
6. **Attendance Tracking** — Select course and date, mark Present/Absent/Late (with "Mark All Present" quick action), save sessions, and view Attendance History Log & per-student attendance percentage.
7. **Timetable Management** — Weekly Mon–Fri class schedule grid, department filter, and add/remove schedule slots.
8. **Login / Register** — Simulated user authentication with demo Admin login (`admin@collegepro.edu` / `admin123`) and new account registration.

### Bonus Features
- **Grades & Fee Management** — Update student GPA/grades and track tuition fee payments (`Paid`, `Partial`, `Pending`).
- **Student Performance Analytics** — Visual department enrollment chart and status breakdown.
- **Export Reports (CSV & PDF)** — Generate Student, Faculty, Course, Attendance, and Fee/Grade reports with one-click CSV download and Print/Save as PDF.
- **Notice Board & Event Calendar** — Publish campus notices and add upcoming academic events.
- **Dark Mode Toggle** — Smooth light/dark theme switching.

---

## Project Structure

```text
college-pro-system/
├── index.html          # Semantic HTML5 layout & all module sections/modals
├── style.css           # Responsive CSS3 styling, #1A56DB palette, dark mode, print styles
├── script.js           # JavaScript data store, CRUD logic, localStorage, CSV export
├── README.md           # Project documentation & setup guide
└── PROJECT_REPORT.md   # 1-2 page project report
```

---

## Setup & Running Locally

1. Download or clone this folder.
2. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox), **or** serve it with VS Code Live Server / `npx serve`.
3. Use the **Reset Demo Data** button in the sidebar at any time to restore the initial sample dataset.

