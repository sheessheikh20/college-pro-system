/**
 * CollegePro — Institutional Academic ERP
 * Frontend-only SPA using JavaScript arrays/objects + localStorage persistence.
 */

const STORAGE_KEY = "collegepro_data_v1";
const THEME_KEY = "collegepro_theme";

// UI State for sorting & pagination
let studentSort = { key: "id", asc: true };
let studentPage = 1;
const STUDENTS_PER_PAGE = 8;

// -------------------- Default Demo Data --------------------
function getDefaultData() {
  return {
    academicTerm: "Fall 2026",
    departments: [
      { id: 1, name: "Computer Science", head: "Dr. Arvind Kumar", established_year: 2012, description: "Software engineering, AI, algorithms, and data systems." },
      { id: 2, name: "Electronics & Communication", head: "Dr. Meena Iyer", established_year: 2013, description: "VLSI, embedded systems, signal processing, and IoT." },
      { id: 3, name: "Mechanical Engineering", head: "Prof. Rajesh Verma", established_year: 2010, description: "Thermodynamics, robotics, CAD/CAM, and manufacturing." },
      { id: 4, name: "Civil Engineering", head: "Dr. Suresh Nair", established_year: 2011, description: "Structural design, urban planning, and sustainable infra." },
      { id: 5, name: "Business Administration", head: "Dr. Ananya Rao", established_year: 2015, description: "Management, finance, business analytics, and marketing." },
      { id: 6, name: "Arts & Humanities", head: "Prof. Kavita Menon", established_year: 2016, description: "Literature, psychology, economics, and media studies." }
    ],
    faculty: [
      { id: 1, name: "Dr. Arvind Kumar", email: "arvind.kumar@collegepro.edu", department: "Computer Science", qualification: "Ph.D. in Computer Science", join_date: "2018-07-15" },
      { id: 2, name: "Prof. Neha Gupta", email: "neha.gupta@collegepro.edu", department: "Computer Science", qualification: "M.Tech in AI & ML", join_date: "2020-01-10" },
      { id: 3, name: "Dr. Meena Iyer", email: "meena.iyer@collegepro.edu", department: "Electronics & Communication", qualification: "Ph.D. in VLSI Design", join_date: "2017-08-01" },
      { id: 4, name: "Dr. Ananya Rao", email: "ananya.rao@collegepro.edu", department: "Business Administration", qualification: "Ph.D. in Management", join_date: "2019-06-20" },
      { id: 5, name: "Prof. Rajesh Verma", email: "rajesh.verma@collegepro.edu", department: "Mechanical Engineering", qualification: "M.E. in Robotics", join_date: "2016-09-05" },
      { id: 6, name: "Prof. Kavita Menon", email: "kavita.menon@collegepro.edu", department: "Arts & Humanities", qualification: "M.A., NET Qualified", join_date: "2021-02-14" }
    ],
    courses: [
      { id: 1, name: "Data Structures & Algorithms", code: "CS201", department: "Computer Science", credits: 4, faculty_id: 1, schedule: "Mon & Wed 09:00 AM" },
      { id: 2, name: "Database Management Systems", code: "CS302", department: "Computer Science", credits: 4, faculty_id: 1, schedule: "Tue & Thu 11:00 AM" },
      { id: 3, name: "Web Development", code: "CS205", department: "Computer Science", credits: 3, faculty_id: 2, schedule: "Mon & Fri 11:00 AM" },
      { id: 4, name: "Machine Learning", code: "CS401", department: "Computer Science", credits: 4, faculty_id: 2, schedule: "Wed & Fri 02:00 PM" },
      { id: 5, name: "Business Analytics", code: "BA301", department: "Business Administration", credits: 3, faculty_id: 4, schedule: "Tue & Thu 09:00 AM" },
      { id: 6, name: "Digital Marketing", code: "BA204", department: "Business Administration", credits: 3, faculty_id: 4, schedule: "Thu 02:00 PM" }
    ],
    students: [
      { id: 1, name: "John Smith", email: "john.smith@college.edu", phone: "+91 9876543210", department: "Computer Science", year: "3rd Year", status: "Active", enrollment_date: "2024-06-01", gpa: 3.8, total_fee: 85000, paid_fee: 85000 },
      { id: 2, name: "Sarah Johnson", email: "sarah.j@college.edu", phone: "+91 9876543211", department: "Business Administration", year: "2nd Year", status: "Active", enrollment_date: "2025-06-01", gpa: 3.6, total_fee: 75000, paid_fee: 50000 },
      { id: 3, name: "Aarav Patel", email: "aarav.patel@college.edu", phone: "+91 9823456712", department: "Computer Science", year: "1st Year", status: "Enrolled", enrollment_date: "2026-07-10", gpa: 3.9, total_fee: 85000, paid_fee: 85000 },
      { id: 4, name: "Divya Krishnan", email: "divya.k@college.edu", phone: "+91 9845012345", department: "Electronics & Communication", year: "4th Year", status: "Graduated", enrollment_date: "2022-06-15", gpa: 3.7, total_fee: 80000, paid_fee: 80000 },
      { id: 5, name: "Rohan Mehta", email: "rohan.mehta@college.edu", phone: "+91 9811223344", department: "Mechanical Engineering", year: "2nd Year", status: "On Leave", enrollment_date: "2025-06-12", gpa: 3.1, total_fee: 78000, paid_fee: 40000 },
      { id: 6, name: "Sneha Reddy", email: "sneha.r@college.edu", phone: "+91 9700112233", department: "Civil Engineering", year: "3rd Year", status: "Active", enrollment_date: "2024-06-20", gpa: 3.5, total_fee: 76000, paid_fee: 76000 },
      { id: 7, name: "Vikram Singh", email: "vikram.s@college.edu", phone: "+91 9988776655", department: "Arts & Humanities", year: "1st Year", status: "Dropped", enrollment_date: "2026-07-05", gpa: 2.4, total_fee: 60000, paid_fee: 20000 },
      { id: 8, name: "Priya Nair", email: "priya.nair@college.edu", phone: "+91 9895123456", department: "Computer Science", year: "2nd Year", status: "Active", enrollment_date: "2025-06-08", gpa: 3.95, total_fee: 85000, paid_fee: 85000 }
    ],
    attendance: [
      { id: 1, student_id: 1, course_id: 1, date: "2026-11-28", status: "Present" },
      { id: 2, student_id: 3, course_id: 1, date: "2026-11-28", status: "Present" },
      { id: 3, student_id: 8, course_id: 1, date: "2026-11-28", status: "Present" },
      { id: 4, student_id: 2, course_id: 5, date: "2026-11-28", status: "Late" },
      { id: 5, student_id: 4, course_id: 2, date: "2026-11-27", status: "Present" },
      { id: 6, student_id: 6, course_id: 3, date: "2026-11-27", status: "Absent" }
    ],
    timetable: [
      { id: 1, day: "Monday", slot: "09:00 - 10:30", course_id: 1, room: "CS-101" },
      { id: 2, day: "Monday", slot: "11:00 - 12:30", course_id: 3, room: "Lab-2" },
      { id: 3, day: "Tuesday", slot: "09:00 - 10:30", course_id: 5, room: "BA-204" },
      { id: 4, day: "Tuesday", slot: "11:00 - 12:30", course_id: 2, room: "CS-102" },
      { id: 5, day: "Wednesday", slot: "09:00 - 10:30", course_id: 1, room: "CS-101" },
      { id: 6, day: "Wednesday", slot: "14:00 - 15:30", course_id: 4, room: "AI-Lab" },
      { id: 7, day: "Thursday", slot: "11:00 - 12:30", course_id: 2, room: "CS-102" },
      { id: 8, day: "Thursday", slot: "14:00 - 15:30", course_id: 6, room: "BA-105" },
      { id: 9, day: "Friday", slot: "11:00 - 12:30", course_id: 3, room: "Lab-2" },
      { id: 10, day: "Friday", slot: "14:00 - 15:30", course_id: 4, room: "AI-Lab" }
    ],
    notices: [
      { id: 1, title: "Semester End Exam Schedule Released", body: "Final theory examinations begin from Dec 15. Download hall tickets from the portal.", date: "2026-11-28" },
      { id: 2, title: "Annual Tech Symposium 2026", body: "Project showcase & hackathon registrations open for all departments.", date: "2026-11-25" },
      { id: 3, title: "Tuition Fee Payment Reminder", body: "Students with pending balances are requested to clear dues before Dec 10.", date: "2026-11-20" }
    ],
    events: [
      { id: 1, title: "AI & Web Dev Workshop", date: "2026-12-05", location: "Main Auditorium" },
      { id: 2, title: "Campus Placement Drive", date: "2026-12-12", location: "Placement Cell" },
      { id: 3, title: "Semester Final Exams", date: "2026-12-15", location: "Exam Blocks A & B" },
      { id: 4, title: "Winter Convocation", date: "2026-12-28", location: "Convocation Hall" }
    ],
    users: [
      { name: "Admin User", email: "admin@collegepro.edu", password: "admin123", role: "Administrator" }
    ],
    currentUser: { name: "Admin User", email: "admin@collegepro.edu", role: "Administrator" }
  };
}

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.students) && Array.isArray(parsed.departments)) {
        return parsed;
      }
    }
  } catch (e) {
    // Recover gracefully on corrupted storage
  }
  const def = getDefaultData();
  saveState(def);
  return def;
}

function saveState(nextState = state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
}

function nextId(arr) {
  return arr.length ? Math.max(...arr.map(x => Number(x.id) || 0)) + 1 : 1;
}

// -------------------- Validation & Sanitization Helpers --------------------
function clampGpa(val) {
  const num = parseFloat(val);
  if (isNaN(num)) return 0;
  return Math.min(4.0, Math.max(0.0, Number(num.toFixed(2))));
}

function normalizeFeePayment(totalFee, paidFee) {
  const total = Math.max(0, Math.round(Number(totalFee) || 0));
  const paid = Math.min(total, Math.max(0, Math.round(Number(paidFee) || 0)));
  return { total_fee: total, paid_fee: paid };
}

function isDuplicateStudentEmail(email, excludeId = null) {
  const target = String(email || "").trim().toLowerCase();
  return state.students.some(s => s.id !== excludeId && s.email.toLowerCase() === target);
}

function isDuplicateCourseCode(code, excludeId = null) {
  const target = String(code || "").trim().toUpperCase();
  return state.courses.some(c => c.id !== excludeId && c.code.toUpperCase() === target);
}

function hasTimetableConflict(day, slot, room, excludeId = null) {
  const normRoom = String(room || "").trim().toLowerCase();
  return state.timetable.some(
    t => t.id !== excludeId && t.day === day && t.slot === slot && t.room.trim().toLowerCase() === normRoom
  );
}

function paginateList(items, page = 1, pageSize = STUDENTS_PER_PAGE) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    page: safePage,
    totalPages,
    totalItems: items.length
  };
}

function sortStudentsBy(list, key = studentSort.key, asc = studentSort.asc) {
  return [...list].sort((a, b) => {
    const va = a[key] ?? "";
    const vb = b[key] ?? "";
    if (typeof va === "number" && typeof vb === "number") return asc ? va - vb : vb - va;
    return asc
      ? String(va).localeCompare(String(vb))
      : String(vb).localeCompare(String(va));
  });
}

// -------------------- UI Feedback & Confirm Modal --------------------
function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas ${type === "error" ? "fa-circle-exclamation" : "fa-circle-check"}"></i><span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

function openConfirmModal(title, message, onConfirm) {
  document.getElementById("confirmModalTitle").textContent = title;
  document.getElementById("confirmModalMessage").textContent = message;
  const okBtn = document.getElementById("confirmOkBtn");
  const cancelBtn = document.getElementById("confirmCancelBtn");

  okBtn.onclick = () => {
    closeModal("confirmModal");
    onConfirm();
  };
  cancelBtn.onclick = () => closeModal("confirmModal");
  openModal("confirmModal");
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function statusBadge(status) {
  const key = String(status).toLowerCase().replace(/\s+/g, "");
  return `<span class="badge badge-${key}">${escapeHtml(status)}</span>`;
}

function getFacultyName(facultyId) {
  const f = state.faculty.find(x => x.id === Number(facultyId));
  return f ? f.name : "Unassigned";
}

function getCourseById(courseId) {
  return state.courses.find(x => x.id === Number(courseId));
}

function computeFeeStatus(s) {
  const paid = Number(s.paid_fee) || 0;
  const total = Number(s.total_fee) || 0;
  if (paid <= 0) return "Pending";
  if (paid >= total) return "Paid";
  return "Partial";
}

function computeGpaGrade(gpa) {
  const g = clampGpa(gpa);
  if (g >= 3.7) return "A";
  if (g >= 3.3) return "A-";
  if (g >= 3.0) return "B+";
  if (g >= 2.7) return "B";
  if (g >= 2.0) return "C";
  return "D";
}

function computeOverallAttendance(studentId) {
  const recs = state.attendance.filter(a => a.student_id === studentId);
  if (!recs.length) return "100%";
  const present = recs.filter(r => r.status === "Present" || r.status === "Late").length;
  return `${Math.round((present / recs.length) * 100)}%`;
}

// -------------------- Navigation & Layout --------------------
const sectionMeta = {
  dashboard: { title: "Dashboard", breadcrumb: "Dashboard" },
  students: { title: "Student Management", breadcrumb: "Students" },
  faculty: { title: "Faculty Management", breadcrumb: "Faculty" },
  courses: { title: "Course Management", breadcrumb: "Courses" },
  departments: { title: "Department Management", breadcrumb: "Departments" },
  attendance: { title: "Attendance Tracking", breadcrumb: "Attendance" },
  timetable: { title: "Timetable Management", breadcrumb: "Timetable" },
  academics: { title: "Grades & Fee Ledger", breadcrumb: "Grades & Fees" },
  reports: { title: "Reports & Analytics", breadcrumb: "Reports" }
};

function navigateTo(sectionId) {
  document.querySelectorAll(".content-section").forEach(sec => sec.classList.remove("active"));
  document.querySelectorAll(".nav-link").forEach(link => link.classList.remove("active"));

  const target = document.getElementById(sectionId);
  const nav = document.querySelector(`.nav-link[data-section="${sectionId}"]`);
  if (target) target.classList.add("active");
  if (nav) nav.classList.add("active");

  const meta = sectionMeta[sectionId] || sectionMeta.dashboard;
  document.getElementById("pageTitle").textContent = meta.title;

  closeMobileSidebar();
  renderCurrentSection(sectionId);
}

function renderCurrentSection(sectionId) {
  populateDepartmentDropdowns();
  updateSidebarCounters();
  if (sectionId === "dashboard") renderDashboard();
  else if (sectionId === "students") renderStudents();
  else if (sectionId === "faculty") renderFaculty();
  else if (sectionId === "courses") renderCourses();
  else if (sectionId === "departments") renderDepartments();
  else if (sectionId === "attendance") renderAttendanceSection();
  else if (sectionId === "timetable") renderTimetable();
  else if (sectionId === "academics") renderAcademics();
  else if (sectionId === "reports") renderReports();
}

function updateSidebarCounters() {
  const sCount = document.getElementById("navStudentCount");
  const fCount = document.getElementById("navFacultyCount");
  if (sCount) sCount.textContent = state.students.length;
  if (fCount) fCount.textContent = state.faculty.length;
}

function openMobileSidebar() {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("sidebarBackdrop").classList.add("show");
}

function closeMobileSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarBackdrop").classList.remove("show");
}

function populateDepartmentDropdowns() {
  const ids = ["studentDeptFilter", "facultyDeptFilter", "courseDeptFilter", "timetableDeptFilter"];
  ids.forEach(id => {
    const sel = document.getElementById(id);
    if (!sel) return;
    const prev = sel.value;
    sel.innerHTML = `<option value="">All Departments</option>` +
      state.departments.map(d => `<option value="${escapeHtml(d.name)}">${escapeHtml(d.name)}</option>`).join("");
    sel.value = prev;
  });
}

// -------------------- 1. Dashboard --------------------
function renderDashboard() {
  const totalStudents = state.students.length;
  const activeCount = state.students.filter(s => s.status === "Active" || s.status === "Enrolled").length;
  document.getElementById("statTotalStudents").textContent = totalStudents;
  document.getElementById("statActiveStudents").textContent = `${activeCount} Active / Enrolled`;
  document.getElementById("statTotalFaculty").textContent = state.faculty.length;
  document.getElementById("statTotalCourses").textContent = state.courses.length;
  document.getElementById("statTotalDepts").textContent = `${state.departments.length} Depts`;

  const totalAtt = state.attendance.length;
  const presentAtt = state.attendance.filter(a => a.status === "Present" || a.status === "Late").length;
  const avgAtt = totalAtt ? Math.round((presentAtt / totalAtt) * 100) : 100;
  document.getElementById("statAvgAttendance").textContent = `${avgAtt}%`;

  // Department Bar Chart
  const deptChart = document.getElementById("deptChartContainer");
  const maxCount = Math.max(1, ...state.departments.map(d => state.students.filter(s => s.department === d.name).length));
  deptChart.innerHTML = state.departments.map(d => {
    const count = state.students.filter(s => s.department === d.name).length;
    const pct = Math.round((count / maxCount) * 100);
    return `
      <div class="bar-row">
        <span class="bar-label" title="${escapeHtml(d.name)}">${escapeHtml(d.name)}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
        <span class="bar-count">${count}</span>
      </div>`;
  }).join("");

  // SVG Donut Chart for Student Statuses
  const statusDefs = [
    { name: "Active", color: "#10B981" },
    { name: "Enrolled", color: "#F59E0B" },
    { name: "Graduated", color: "#1A56DB" },
    { name: "On Leave", color: "#64748B" },
    { name: "Dropped", color: "#EF4444" }
  ];
  const r = 52;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const segments = statusDefs.map(sd => {
    const count = state.students.filter(s => s.status === sd.name).length;
    const len = totalStudents ? (count / totalStudents) * circ : 0;
    const seg = `<circle cx="68" cy="68" r="${r}" fill="none" stroke="${sd.color}" stroke-width="18" stroke-dasharray="${len} ${circ - len}" stroke-dashoffset="-${offset}" />`;
    offset += len;
    return { ...sd, count, seg };
  });

  document.getElementById("statusChartContainer").innerHTML = `
    <div class="donut-svg-wrap">
      <svg viewBox="0 0 136 136" width="136" height="136" style="transform:rotate(-90deg);">
        <circle cx="68" cy="68" r="${r}" fill="none" stroke="var(--bg-body)" stroke-width="18" />
        ${segments.map(s => s.seg).join("")}
      </svg>
      <div class="donut-center">
        <strong>${totalStudents}</strong>
        <span>Total</span>
      </div>
    </div>
    <div class="donut-legend">
      ${segments.map(s => `
        <div class="legend-item" onclick="filterStudentsByStatus('${s.name}')" title="Filter students by ${s.name}">
          <div class="legend-left">
            <span class="legend-dot" style="background:${s.color}"></span>
            <span>${s.name}</span>
          </div>
          <strong class="mono">${s.count}</strong>
        </div>
      `).join("")}
    </div>
  `;

  // Recent Enrollments (clickable rows -> Student Dossier)
  const recent = [...state.students].sort((a, b) => b.id - a.id).slice(0, 5);
  document.getElementById("recentStudentsBody").innerHTML = recent.map(s => `
    <tr class="clickable-row" onclick="openStudentProfile(${s.id})">
      <td><div class="cell-primary">${escapeHtml(s.name)}</div><div class="cell-sub">${escapeHtml(s.email)}</div></td>
      <td>${escapeHtml(s.department)}</td>
      <td>${escapeHtml(s.year)}</td>
      <td>${statusBadge(s.status)}</td>
    </tr>
  `).join("");

  // Notices & Events
  document.getElementById("noticeCountBadge").textContent = state.notices.length;
  document.getElementById("noticeListContainer").innerHTML = state.notices.length
    ? state.notices.map(n => `
      <div class="notice-item">
        <div class="notice-item-head">
          <h4>${escapeHtml(n.title)}</h4>
          <button class="btn-micro-del" title="Delete Notice" onclick="deleteNotice(${n.id})"><i class="fas fa-times"></i></button>
        </div>
        <p>${escapeHtml(n.body)}</p>
        <span class="notice-date"><i class="far fa-clock"></i> ${escapeHtml(n.date)}</span>
      </div>`).join("")
    : `<p class="card-sub">No active notices.</p>`;

  document.getElementById("eventCalendarGrid").innerHTML = state.events.length
    ? state.events.map(ev => {
      const dt = new Date(ev.date + "T00:00:00");
      const day = isNaN(dt) ? "--" : String(dt.getDate()).padStart(2, "0");
      const month = isNaN(dt) ? "" : dt.toLocaleString("en-US", { month: "short" });
      return `
        <div class="event-card">
          <div class="event-date-box">
            <span class="day">${day}</span>
            <span class="month">${month}</span>
          </div>
          <div class="event-info">
            <h4>${escapeHtml(ev.title)}</h4>
            <p><i class="fas fa-location-dot"></i> ${escapeHtml(ev.location)}</p>
          </div>
          <button class="btn-micro-del" title="Delete Event" onclick="deleteEvent(${ev.id})"><i class="fas fa-times"></i></button>
        </div>`;
    }).join("")
    : `<p class="card-sub">No upcoming events scheduled.</p>`;
}

// -------------------- 2. Students CRUD + Dossier + Sorting + Pagination --------------------
function renderStudents() {
  const q = document.getElementById("studentSearchInput").value.trim().toLowerCase();
  const dept = document.getElementById("studentDeptFilter").value;
  const status = document.getElementById("studentStatusFilter").value;

  const filtered = state.students.filter(s => {
    const matchQ = !q || s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q) || String(s.id).includes(q);
    const matchD = !dept || s.department === dept;
    const matchS = !status || s.status === status;
    return matchQ && matchD && matchS;
  });

  const sorted = sortStudentsBy(filtered, studentSort.key, studentSort.asc);
  const paged = paginateList(sorted, studentPage, STUDENTS_PER_PAGE);
  studentPage = paged.page;

  const tbody = document.getElementById("studentsTableBody");
  if (!paged.items.length) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;color:var(--text-muted);padding:24px;">No matching students found.</td></tr>`;
    document.getElementById("studentsPagination").innerHTML = "";
    return;
  }

  tbody.innerHTML = paged.items.map(s => `
    <tr class="clickable-row" onclick="openStudentProfile(${s.id})">
      <td class="mono">#${s.id}</td>
      <td>
        <div class="cell-primary">${escapeHtml(s.name)}</div>
        <div class="cell-sub">${escapeHtml(s.email)}</div>
      </td>
      <td class="mono">${escapeHtml(s.phone)}</td>
      <td>${escapeHtml(s.department)}</td>
      <td>${escapeHtml(s.year)}</td>
      <td>${statusBadge(s.status)}</td>
      <td class="mono"><strong>${clampGpa(s.gpa ?? 3.5).toFixed(2)}</strong></td>
      <td onclick="event.stopPropagation()">
        <div class="action-btns">
          <button class="icon-btn" title="View Dossier" onclick="openStudentProfile(${s.id})"><i class="fas fa-eye"></i></button>
          <button class="icon-btn" title="Edit Student" onclick="openStudentModal(${s.id})"><i class="fas fa-pen"></i></button>
          <button class="icon-btn btn-danger-icon" title="Delete Student" onclick="deleteStudent(${s.id})"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join("");

  document.getElementById("studentsPagination").innerHTML = `
    <span>Showing ${paged.items.length} of ${paged.totalItems} students (Page ${paged.page} of ${paged.totalPages})</span>
    <div class="pagination-btns">
      <button class="btn btn-sm btn-outline" ${paged.page <= 1 ? "disabled" : ""} onclick="changeStudentPage(${paged.page - 1})">Prev</button>
      <button class="btn btn-sm btn-outline" ${paged.page >= paged.totalPages ? "disabled" : ""} onclick="changeStudentPage(${paged.page + 1})">Next</button>
    </div>
  `;
}

function changeStudentPage(p) {
  studentPage = p;
  renderStudents();
}

function openStudentProfile(id) {
  const s = state.students.find(x => x.id === id);
  if (!s) return;
  const initials = s.name.split(" ").map(p => p[0]).join("").slice(0, 2).toUpperCase();
  const feeStatus = computeFeeStatus(s);
  const balance = Math.max(0, (s.total_fee || 0) - (s.paid_fee || 0));

  document.getElementById("modalTitle").textContent = "Student Academic Dossier";
  const form = document.getElementById("modalForm");
  form.onsubmit = (e) => e.preventDefault();
  form.innerHTML = `
    <div class="dossier-header">
      <div class="dossier-avatar">${escapeHtml(initials)}</div>
      <div style="flex:1;">
        <h3>${escapeHtml(s.name)}</h3>
        <p class="card-sub">${escapeHtml(s.department)} · ${escapeHtml(s.year)}</p>
        <div style="margin-top:6px;">${statusBadge(s.status)}</div>
      </div>
      <span class="code-pill">#STU-${String(s.id).padStart(3, "0")}</span>
    </div>
    <div class="dossier-stats">
      <div class="dossier-stat-box"><span>Current GPA</span><strong>${clampGpa(s.gpa ?? 3.5).toFixed(2)} (${computeGpaGrade(s.gpa ?? 3.5)})</strong></div>
      <div class="dossier-stat-box"><span>Attendance</span><strong>${computeOverallAttendance(s.id)}</strong></div>
      <div class="dossier-stat-box"><span>Fee Balance</span><strong>₹${balance.toLocaleString()}</strong></div>
    </div>
    <div class="entity-meta">
      <span><i class="fas fa-envelope"></i> ${escapeHtml(s.email)}</span>
      <span><i class="fas fa-phone"></i> ${escapeHtml(s.phone)}</span>
      <span><i class="fas fa-calendar"></i> Enrolled: ${escapeHtml(s.enrollment_date)}</span>
      <span><i class="fas fa-receipt"></i> Tuition Status: ${statusBadge(feeStatus)} (Paid ₹${Number(s.paid_fee || 0).toLocaleString()} / ₹${Number(s.total_fee || 0).toLocaleString()})</span>
    </div>
    <div class="modal-footer">
      <button type="button" class="btn btn-outline" onclick="closeModal('crudModal')">Close</button>
      <button type="button" class="btn btn-primary" onclick="openStudentModal(${s.id})"><i class="fas fa-pen"></i> Edit Record</button>
    </div>
  `;
  openModal("crudModal");
}

function openStudentModal(id = null) {
  const s = id ? state.students.find(x => x.id === id) : null;
  document.getElementById("modalTitle").textContent = s ? "Edit Student" : "Enroll New Student";
  const deptOpts = state.departments.map(d =>
    `<option value="${escapeHtml(d.name)}" ${s && s.department === d.name ? "selected" : ""}>${escapeHtml(d.name)}</option>`
  ).join("");
  const statuses = ["Active", "Enrolled", "Graduated", "On Leave", "Dropped"];
  const statusOpts = statuses.map(st =>
    `<option value="${st}" ${s && s.status === st ? "selected" : ""}>${st}</option>`
  ).join("");
  const years = ["1st Year", "2nd Year", "3rd Year", "4th Year"];
  const yearOpts = years.map(y =>
    `<option value="${y}" ${s && s.year === y ? "selected" : ""}>${y}</option>`
  ).join("");

  const form = document.getElementById("modalForm");
  form.innerHTML = `
    <div class="form-grid-2">
      <div class="form-group">
        <label for="stuNameInput">Full Name</label>
        <input id="stuNameInput" type="text" name="name" class="form-input" value="${escapeHtml(s?.name || "")}" required />
      </div>
      <div class="form-group">
        <label for="stuEmailInput">Email</label>
        <input id="stuEmailInput" type="email" name="email" class="form-input" value="${escapeHtml(s?.email || "")}" required />
      </div>
    </div>
    <div class="form-grid-2">
      <div class="form-group">
        <label for="stuPhoneInput">Phone</label>
        <input id="stuPhoneInput" type="text" name="phone" class="form-input" value="${escapeHtml(s?.phone || "+91 ")}" required />
      </div>
      <div class="form-group">
        <label for="stuDeptInput">Department</label>
        <select id="stuDeptInput" name="department" class="form-select">${deptOpts}</select>
      </div>
    </div>
    <div class="form-grid-2">
      <div class="form-group">
        <label for="stuYearInput">Year</label>
        <select id="stuYearInput" name="year" class="form-select">${yearOpts}</select>
      </div>
      <div class="form-group">
        <label for="stuStatusInput">Status</label>
        <select id="stuStatusInput" name="status" class="form-select">${statusOpts}</select>
      </div>
    </div>
    <div class="form-grid-2">
      <div class="form-group">
        <label for="stuDateInput">Enrollment Date</label>
        <input id="stuDateInput" type="date" name="enrollment_date" class="form-input" value="${escapeHtml(s?.enrollment_date || new Date().toISOString().slice(0, 10))}" required />
      </div>
      <div class="form-group">
        <label for="stuGpaInput">GPA (0.0 - 4.0)</label>
        <input id="stuGpaInput" type="number" step="0.01" min="0" max="4" name="gpa" class="form-input" value="${s?.gpa ?? 3.5}" required />
      </div>
    </div>
    <div class="modal-footer">
      <button type="button" class="btn btn-outline" onclick="closeModal('crudModal')">Cancel</button>
      <button type="submit" class="btn btn-primary">${s ? "Save Changes" : "Enroll Student"}</button>
    </div>
  `;

  form.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const email = fd.get("email").trim();
    if (isDuplicateStudentEmail(email, s?.id ?? null)) {
      return showToast("A student with this email already exists.", "error");
    }
    const payload = {
      id: s ? s.id : nextId(state.students),
      name: fd.get("name").trim(),
      email,
      phone: fd.get("phone").trim(),
      department: fd.get("department"),
      year: fd.get("year"),
      status: fd.get("status"),
      enrollment_date: fd.get("enrollment_date"),
      gpa: clampGpa(fd.get("gpa")),
      total_fee: s?.total_fee ?? 80000,
      paid_fee: s?.paid_fee ?? 40000
    };
    if (s) {
      state.students = state.students.map(x => (x.id === s.id ? payload : x));
      showToast("Student updated successfully.");
    } else {
      state.students.push(payload);
      showToast("New student enrolled.");
    }
    saveState();
    updateSidebarCounters();
    closeModal("crudModal");
    renderStudents();
  };
  openModal("crudModal");
}

function deleteStudent(id) {
  openConfirmModal("Delete Student", "Are you sure you want to permanently delete this student record?", () => {
    state.students = state.students.filter(s => s.id !== id);
    saveState();
    updateSidebarCounters();
    renderStudents();
    showToast("Student deleted.");
  });
}

// -------------------- 3. Faculty CRUD --------------------
function renderFaculty() {
  const q = document.getElementById("facultySearchInput").value.trim().toLowerCase();
  const dept = document.getElementById("facultyDeptFilter").value;

  const filtered = state.faculty.filter(f => {
    const matchQ = !q || f.name.toLowerCase().includes(q) || f.qualification.toLowerCase().includes(q);
    const matchD = !dept || f.department === dept;
    return matchQ && matchD;
  });

  const tbody = document.getElementById("facultyTableBody");
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:24px;">No faculty members found.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(f => {
    const assigned = state.courses.filter(c => c.faculty_id === f.id).map(c => c.code).join(", ") || "—";
    return `
      <tr>
        <td class="mono">#${f.id}</td>
        <td>
          <div class="cell-primary">${escapeHtml(f.name)}</div>
          <div class="cell-sub">${escapeHtml(f.email)}</div>
        </td>
        <td>${escapeHtml(f.department)}</td>
        <td>${escapeHtml(f.qualification)}</td>
        <td class="mono">${escapeHtml(f.join_date)}</td>
        <td><span class="code-pill">${escapeHtml(assigned)}</span></td>
        <td>
          <div class="action-btns">
            <button class="icon-btn" title="Edit Faculty" onclick="openFacultyModal(${f.id})"><i class="fas fa-pen"></i></button>
            <button class="icon-btn btn-danger-icon" title="Delete Faculty" onclick="deleteFaculty(${f.id})"><i class="fas fa-trash"></i></button>
          </div>
        </td>
      </tr>`;
  }).join("");
}

function openFacultyModal(id = null) {
  const f = id ? state.faculty.find(x => x.id === id) : null;
  document.getElementById("modalTitle").textContent = f ? "Edit Faculty Member" : "Add Faculty Member";
  const deptOpts = state.departments.map(d =>
    `<option value="${escapeHtml(d.name)}" ${f && f.department === d.name ? "selected" : ""}>${escapeHtml(d.name)}</option>`
  ).join("");

  const form = document.getElementById("modalForm");
  form.innerHTML = `
    <div class="form-grid-2">
      <div class="form-group">
        <label for="facNameInput">Full Name</label>
        <input id="facNameInput" type="text" name="name" class="form-input" value="${escapeHtml(f?.name || "")}" required />
      </div>
      <div class="form-group">
        <label for="facEmailInput">Email</label>
        <input id="facEmailInput" type="email" name="email" class="form-input" value="${escapeHtml(f?.email || "")}" required />
      </div>
    </div>
    <div class="form-grid-2">
      <div class="form-group">
        <label for="facDeptInput">Department</label>
        <select id="facDeptInput" name="department" class="form-select">${deptOpts}</select>
      </div>
      <div class="form-group">
        <label for="facQualInput">Qualification</label>
        <input id="facQualInput" type="text" name="qualification" class="form-input" value="${escapeHtml(f?.qualification || "")}" placeholder="e.g. Ph.D. in CS" required />
      </div>
    </div>
    <div class="form-group">
      <label for="facJoinInput">Join Date</label>
      <input id="facJoinInput" type="date" name="join_date" class="form-input" value="${escapeHtml(f?.join_date || new Date().toISOString().slice(0, 10))}" required />
    </div>
    <div class="modal-footer">
      <button type="button" class="btn btn-outline" onclick="closeModal('crudModal')">Cancel</button>
      <button type="submit" class="btn btn-primary">${f ? "Save Changes" : "Add Faculty"}</button>
    </div>
  `;

  form.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const payload = {
      id: f ? f.id : nextId(state.faculty),
      name: fd.get("name").trim(),
      email: fd.get("email").trim(),
      department: fd.get("department"),
      qualification: fd.get("qualification").trim(),
      join_date: fd.get("join_date")
    };
    if (f) {
      state.faculty = state.faculty.map(x => (x.id === f.id ? payload : x));
      showToast("Faculty updated.");
    } else {
      state.faculty.push(payload);
      showToast("Faculty member added.");
    }
    saveState();
    updateSidebarCounters();
    closeModal("crudModal");
    renderFaculty();
  };
  openModal("crudModal");
}

function deleteFaculty(id) {
  openConfirmModal("Remove Faculty", "Remove this faculty member from the directory?", () => {
    state.faculty = state.faculty.filter(f => f.id !== id);
    saveState();
    updateSidebarCounters();
    renderFaculty();
    showToast("Faculty member removed.");
  });
}

// -------------------- 4. Courses CRUD --------------------
function renderCourses() {
  const q = document.getElementById("courseSearchInput").value.trim().toLowerCase();
  const dept = document.getElementById("courseDeptFilter").value;

  const filtered = state.courses.filter(c => {
    const matchQ = !q || c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q);
    const matchD = !dept || c.department === dept;
    return matchQ && matchD;
  });

  const grid = document.getElementById("coursesGrid");
  if (!filtered.length) {
    grid.innerHTML = `<div class="card"><p class="card-sub">No courses match your filter.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(c => {
    const facName = getFacultyName(c.faculty_id);
    const initials = facName.split(" ").filter(w => !w.endsWith(".")).map(p => p[0]).join("").slice(0, 2).toUpperCase() || "FA";
    return `
      <div class="entity-card">
        <div class="course-ribbon">
          <span class="code-pill">${escapeHtml(c.code)}</span>
          <span class="badge badge-graduated">${c.credits} Credits</span>
        </div>
        <h3>${escapeHtml(c.name)}</h3>
        <div class="entity-meta">
          <span><i class="fas fa-building-columns"></i> ${escapeHtml(c.department)}</span>
          <span><i class="fas fa-clock"></i> ${escapeHtml(c.schedule)}</span>
        </div>
        <div class="entity-card-footer">
          <span class="instructor-chip"><span class="instructor-dot">${escapeHtml(initials)}</span>${escapeHtml(facName)}</span>
          <div class="action-btns">
            <button class="icon-btn" title="Edit Course" onclick="openCourseModal(${c.id})"><i class="fas fa-pen"></i></button>
            <button class="icon-btn btn-danger-icon" title="Delete Course" onclick="deleteCourse(${c.id})"><i class="fas fa-trash"></i></button>
          </div>
        </div>
      </div>`;
  }).join("");
}

function openCourseModal(id = null) {
  const c = id ? state.courses.find(x => x.id === id) : null;
  document.getElementById("modalTitle").textContent = c ? "Edit Course" : "Create Course";
  const deptOpts = state.departments.map(d =>
    `<option value="${escapeHtml(d.name)}" ${c && c.department === d.name ? "selected" : ""}>${escapeHtml(d.name)}</option>`
  ).join("");
  const facOpts = state.faculty.map(f =>
    `<option value="${f.id}" ${c && Number(c.faculty_id) === f.id ? "selected" : ""}>${escapeHtml(f.name)} (${escapeHtml(f.department)})</option>`
  ).join("");

  const form = document.getElementById("modalForm");
  form.innerHTML = `
    <div class="form-grid-2">
      <div class="form-group">
        <label for="crsNameInput">Course Name</label>
        <input id="crsNameInput" type="text" name="name" class="form-input" value="${escapeHtml(c?.name || "")}" required />
      </div>
      <div class="form-group">
        <label for="crsCodeInput">Course Code</label>
        <input id="crsCodeInput" type="text" name="code" class="form-input" value="${escapeHtml(c?.code || "")}" placeholder="e.g. CS305" required />
      </div>
    </div>
    <div class="form-grid-2">
      <div class="form-group">
        <label for="crsDeptInput">Department</label>
        <select id="crsDeptInput" name="department" class="form-select">${deptOpts}</select>
      </div>
      <div class="form-group">
        <label for="crsCreditsInput">Credits</label>
        <input id="crsCreditsInput" type="number" name="credits" min="1" max="6" class="form-input" value="${c?.credits ?? 3}" required />
      </div>
    </div>
    <div class="form-grid-2">
      <div class="form-group">
        <label for="crsFacInput">Assigned Faculty</label>
        <select id="crsFacInput" name="faculty_id" class="form-select">${facOpts}</select>
      </div>
      <div class="form-group">
        <label for="crsSchedInput">Schedule</label>
        <input id="crsSchedInput" type="text" name="schedule" class="form-input" value="${escapeHtml(c?.schedule || "Mon & Wed 10:00 AM")}" required />
      </div>
    </div>
    <div class="modal-footer">
      <button type="button" class="btn btn-outline" onclick="closeModal('crudModal')">Cancel</button>
      <button type="submit" class="btn btn-primary">${c ? "Save Course" : "Create Course"}</button>
    </div>
  `;

  form.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const code = fd.get("code").trim().toUpperCase();
    if (isDuplicateCourseCode(code, c?.id ?? null)) {
      return showToast(`Course code ${code} already exists.`, "error");
    }
    const payload = {
      id: c ? c.id : nextId(state.courses),
      name: fd.get("name").trim(),
      code,
      department: fd.get("department"),
      credits: Math.min(6, Math.max(1, parseInt(fd.get("credits"), 10) || 3)),
      faculty_id: parseInt(fd.get("faculty_id"), 10),
      schedule: fd.get("schedule").trim()
    };
    if (c) {
      state.courses = state.courses.map(x => (x.id === c.id ? payload : x));
      showToast("Course updated.");
    } else {
      state.courses.push(payload);
      showToast("Course created.");
    }
    saveState();
    closeModal("crudModal");
    renderCourses();
  };
  openModal("crudModal");
}

function deleteCourse(id) {
  openConfirmModal("Delete Course", "Delete this course from the catalog?", () => {
    state.courses = state.courses.filter(c => c.id !== id);
    saveState();
    renderCourses();
    showToast("Course deleted.");
  });
}

// -------------------- 5. Departments CRUD --------------------
function getDeptEmblemSvg(name) {
  const n = name.toLowerCase();
  if (n.includes("computer")) return `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M7 6L3 10L7 14M13 6L17 10L13 14M11 4L9 16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  if (n.includes("electron")) return `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="6" y="6" width="8" height="8" rx="1.5" stroke="currentColor" stroke-width="1.7"/><path d="M8 2.5V6M12 2.5V6M8 14V17.5M12 14V17.5M2.5 8H6M2.5 12H6M14 8H17.5M14 12H17.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;
  if (n.includes("mechan")) return `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="3" stroke="currentColor" stroke-width="1.7"/><path d="M10 2.5V5M10 15V17.5M2.5 10H5M15 10H17.5M4.7 4.7L6.5 6.5M13.5 13.5L15.3 15.3M15.3 4.7L13.5 6.5M6.5 13.5L4.7 15.3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`;
  if (n.includes("civil")) return `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 16H17M5 16V10C5 7.2 7.2 5 10 5C12.8 5 15 7.2 15 10V16M10 5V16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`;
  if (n.includes("business")) return `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3.5 15.5L8 11L11.5 13.5L16.5 6.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 6.5H16.5V10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  return `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M4 16L10 3.5L16 16H4Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>`;
}

function renderDepartments() {
  const q = document.getElementById("deptSearchInput").value.trim().toLowerCase();
  const filtered = state.departments.filter(d =>
    !q || d.name.toLowerCase().includes(q) || d.head.toLowerCase().includes(q)
  );

  const grid = document.getElementById("departmentsGrid");
  grid.innerHTML = filtered.map(d => {
    const stuCount = state.students.filter(s => s.department === d.name).length;
    const facCount = state.faculty.filter(f => f.department === d.name).length;
    const crsCount = state.courses.filter(c => c.department === d.name).length;
    return `
      <div class="entity-card">
        <div class="entity-card-top">
          <div class="dept-emblem-row">
            <div class="dept-emblem">${getDeptEmblemSvg(d.name)}</div>
            <div>
              <h3>${escapeHtml(d.name)}</h3>
              <span class="cell-sub">Head: <strong>${escapeHtml(d.head)}</strong></span>
            </div>
          </div>
          <span class="code-pill">Est. ${d.established_year}</span>
        </div>
        <p class="card-sub">${escapeHtml(d.description)}</p>
        <div class="dept-stat-strip">
          <div><strong>${stuCount}</strong><span>Students</span></div>
          <div><strong>${facCount}</strong><span>Faculty</span></div>
          <div><strong>${crsCount}</strong><span>Courses</span></div>
        </div>
        <div class="entity-card-footer">
          <span class="cell-sub mono">Dept #${d.id}</span>
          <div class="action-btns">
            <button class="icon-btn" title="Edit Department" onclick="openDeptModal(${d.id})"><i class="fas fa-pen"></i></button>
            <button class="icon-btn btn-danger-icon" title="Delete Department" onclick="deleteDept(${d.id})"><i class="fas fa-trash"></i></button>
          </div>
        </div>
      </div>`;
  }).join("");
}

function openDeptModal(id = null) {
  const d = id ? state.departments.find(x => x.id === id) : null;
  document.getElementById("modalTitle").textContent = d ? "Edit Department" : "Add Department";
  const form = document.getElementById("modalForm");
  form.innerHTML = `
    <div class="form-group">
      <label for="deptNameInput">Department Name</label>
      <input id="deptNameInput" type="text" name="name" class="form-input" value="${escapeHtml(d?.name || "")}" required />
    </div>
    <div class="form-grid-2">
      <div class="form-group">
        <label for="deptHeadInput">Head of Department</label>
        <input id="deptHeadInput" type="text" name="head" class="form-input" value="${escapeHtml(d?.head || "")}" required />
      </div>
      <div class="form-group">
        <label for="deptYearInput">Established Year</label>
        <input id="deptYearInput" type="number" name="established_year" min="1950" max="2030" class="form-input" value="${d?.established_year ?? 2020}" required />
      </div>
    </div>
    <div class="form-group">
      <label for="deptDescInput">Description</label>
      <textarea id="deptDescInput" name="description" rows="3" class="form-textarea" required>${escapeHtml(d?.description || "")}</textarea>
    </div>
    <div class="modal-footer">
      <button type="button" class="btn btn-outline" onclick="closeModal('crudModal')">Cancel</button>
      <button type="submit" class="btn btn-primary">${d ? "Save Changes" : "Add Department"}</button>
    </div>
  `;

  form.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const payload = {
      id: d ? d.id : nextId(state.departments),
      name: fd.get("name").trim(),
      head: fd.get("head").trim(),
      established_year: parseInt(fd.get("established_year"), 10) || 2020,
      description: fd.get("description").trim()
    };
    if (d) {
      state.departments = state.departments.map(x => (x.id === d.id ? payload : x));
      showToast("Department updated.");
    } else {
      state.departments.push(payload);
      showToast("Department added.");
    }
    saveState();
    populateDepartmentDropdowns();
    closeModal("crudModal");
    renderDepartments();
  };
  openModal("crudModal");
}

function deleteDept(id) {
  openConfirmModal("Delete Department", "Delete this department? Existing students/courses will retain their department label.", () => {
    state.departments = state.departments.filter(d => d.id !== id);
    saveState();
    populateDepartmentDropdowns();
    renderDepartments();
    showToast("Department deleted.");
  });
}

// -------------------- 6. Attendance Tracking --------------------
function renderAttendanceSection() {
  const courseSel = document.getElementById("attendanceCourseSelect");
  const prevCourse = courseSel.value;
  courseSel.innerHTML = state.courses.map(c =>
    `<option value="${c.id}">${escapeHtml(c.code)} — ${escapeHtml(c.name)}</option>`
  ).join("");
  if (prevCourse) courseSel.value = prevCourse;

  const dateInput = document.getElementById("attendanceDateInput");
  if (!dateInput.value) dateInput.value = new Date().toISOString().slice(0, 10);

  renderAttendanceTable();
  renderAttendanceHistory();
}

function renderAttendanceTable() {
  const courseId = Number(document.getElementById("attendanceCourseSelect").value);
  const dateVal = document.getElementById("attendanceDateInput").value;
  const tbody = document.getElementById("attendanceTableBody");

  const activeStudents = state.students.filter(s => s.status !== "Dropped" && s.status !== "Graduated");
  tbody.innerHTML = activeStudents.map(s => {
    const existing = state.attendance.find(a => a.student_id === s.id && a.course_id === courseId && a.date === dateVal);
    const val = existing ? existing.status : "Present";
    return `
      <tr>
        <td class="mono">#${s.id}</td>
        <td><div class="cell-primary">${escapeHtml(s.name)}</div></td>
        <td>${escapeHtml(s.department)}</td>
        <td>
          <select name="att_${s.id}" class="form-select att-status-select" data-student-id="${s.id}" aria-label="Attendance for ${escapeHtml(s.name)}">
            <option value="Present" ${val === "Present" ? "selected" : ""}>Present</option>
            <option value="Absent" ${val === "Absent" ? "selected" : ""}>Absent</option>
            <option value="Late" ${val === "Late" ? "selected" : ""}>Late</option>
          </select>
        </td>
        <td class="mono"><strong>${computeOverallAttendance(s.id)}</strong></td>
      </tr>`;
  }).join("");
}

function saveAttendanceSession() {
  const courseId = Number(document.getElementById("attendanceCourseSelect").value);
  const dateVal = document.getElementById("attendanceDateInput").value;
  if (!courseId || !dateVal) return showToast("Select a course and date.", "error");

  document.querySelectorAll(".att-status-select").forEach(sel => {
    const studentId = Number(sel.dataset.studentId);
    const status = sel.value;
    const idx = state.attendance.findIndex(a => a.student_id === studentId && a.course_id === courseId && a.date === dateVal);
    if (idx >= 0) state.attendance[idx].status = status;
    else state.attendance.push({ id: nextId(state.attendance), student_id: studentId, course_id: courseId, date: dateVal, status });
  });

  saveState();
  renderAttendanceTable();
  renderAttendanceHistory();
  showToast("Attendance saved for " + dateVal);
}

function renderAttendanceHistory() {
  const grouped = {};
  state.attendance.forEach(a => {
    const key = `${a.date}__${a.course_id}`;
    if (!grouped[key]) grouped[key] = { date: a.date, course_id: a.course_id, Present: 0, Absent: 0, Late: 0 };
    grouped[key][a.status] = (grouped[key][a.status] || 0) + 1;
  });

  const rows = Object.values(grouped).sort((a, b) => b.date.localeCompare(a.date));
  document.getElementById("attendanceHistoryBody").innerHTML = rows.map(r => {
    const c = getCourseById(r.course_id);
    const total = r.Present + r.Absent + r.Late;
    const rate = total ? Math.round(((r.Present + r.Late) / total) * 100) : 0;
    return `
      <tr>
        <td class="mono">${escapeHtml(r.date)}</td>
        <td>${c ? `${escapeHtml(c.code)} — ${escapeHtml(c.name)}` : "Course #" + r.course_id}</td>
        <td><span class="badge badge-present">${r.Present}</span></td>
        <td><span class="badge badge-absent">${r.Absent}</span></td>
        <td><span class="badge badge-late">${r.Late}</span></td>
        <td class="mono"><strong>${rate}%</strong></td>
      </tr>`;
  }).join("");
}

// -------------------- 7. Timetable Management (with Conflict Detection) --------------------
const TIMETABLE_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const TIMETABLE_SLOTS = ["09:00 - 10:30", "11:00 - 12:30", "14:00 - 15:30"];

function renderTimetable() {
  const deptFilter = document.getElementById("timetableDeptFilter").value;
  const tbody = document.getElementById("timetableGridBody");

  tbody.innerHTML = TIMETABLE_SLOTS.map(slot => {
    const cells = TIMETABLE_DAYS.map(day => {
      const items = state.timetable.filter(t => {
        if (t.day !== day || t.slot !== slot) return false;
        const c = getCourseById(t.course_id);
        return !deptFilter || (c && c.department === deptFilter);
      });
      const pills = items.map(t => {
        const c = getCourseById(t.course_id);
        return `
          <div class="tt-pill">
            <button class="tt-remove" title="Remove slot" onclick="deleteTimetableSlot(${t.id})"><i class="fas fa-times"></i></button>
            <strong>${c ? escapeHtml(c.code) : "Course"} — ${c ? escapeHtml(c.name) : ""}</strong>
            <span><i class="fas fa-door-open"></i> ${escapeHtml(t.room)}</span>
          </div>`;
      }).join("");
      return `<td>${pills || '<span class="cell-sub">—</span>'}</td>`;
    }).join("");
    return `<tr><td class="slot-time">${slot}</td>${cells}</tr>`;
  }).join("");
}

function openTimetableModal() {
  document.getElementById("modalTitle").textContent = "Schedule Class";
  const courseOpts = state.courses.map(c =>
    `<option value="${c.id}">${escapeHtml(c.code)} — ${escapeHtml(c.name)}</option>`
  ).join("");
  const dayOpts = TIMETABLE_DAYS.map(d => `<option value="${d}">${d}</option>`).join("");
  const slotOpts = TIMETABLE_SLOTS.map(s => `<option value="${s}">${s}</option>`).join("");

  const form = document.getElementById("modalForm");
  form.innerHTML = `
    <div class="form-group">
      <label for="ttCourseInput">Course</label>
      <select id="ttCourseInput" name="course_id" class="form-select">${courseOpts}</select>
    </div>
    <div class="form-grid-2">
      <div class="form-group">
        <label for="ttDayInput">Day</label>
        <select id="ttDayInput" name="day" class="form-select">${dayOpts}</select>
      </div>
      <div class="form-group">
        <label for="ttSlotInput">Time Slot</label>
        <select id="ttSlotInput" name="slot" class="form-select">${slotOpts}</select>
      </div>
    </div>
    <div class="form-group">
      <label for="ttRoomInput">Room / Lab</label>
      <input id="ttRoomInput" type="text" name="room" class="form-input" placeholder="e.g. CS-104" required />
    </div>
    <div class="modal-footer">
      <button type="button" class="btn btn-outline" onclick="closeModal('crudModal')">Cancel</button>
      <button type="submit" class="btn btn-primary">Add to Timetable</button>
    </div>
  `;

  form.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const day = fd.get("day");
    const slot = fd.get("slot");
    const room = fd.get("room").trim();
    if (hasTimetableConflict(day, slot, room)) {
      return showToast(`Room ${room} is already booked on ${day} (${slot}).`, "error");
    }
    state.timetable.push({
      id: nextId(state.timetable),
      course_id: Number(fd.get("course_id")),
      day,
      slot,
      room
    });
    saveState();
    closeModal("crudModal");
    renderTimetable();
    showToast("Class scheduled on timetable.");
  };
  openModal("crudModal");
}

function deleteTimetableSlot(id) {
  state.timetable = state.timetable.filter(t => t.id !== id);
  saveState();
  renderTimetable();
  showToast("Schedule slot removed.");
}

// -------------------- 8. Grades & Fees --------------------
function renderAcademics() {
  const q = document.getElementById("academicsSearchInput").value.trim().toLowerCase();
  const feeFilter = document.getElementById("feeStatusFilter").value;

  const filtered = state.students.filter(s => {
    const fStatus = computeFeeStatus(s);
    const matchQ = !q || s.name.toLowerCase().includes(q);
    const matchF = !feeFilter || fStatus === feeFilter;
    return matchQ && matchF;
  });

  document.getElementById("academicsTableBody").innerHTML = filtered.map(s => {
    const fStatus = computeFeeStatus(s);
    const gpa = clampGpa(s.gpa ?? 3.5);
    return `
      <tr>
        <td><div class="cell-primary">${escapeHtml(s.name)}</div><div class="cell-sub">${escapeHtml(s.year)}</div></td>
        <td>${escapeHtml(s.department)}</td>
        <td class="mono"><strong>${gpa.toFixed(2)}</strong></td>
        <td><span class="code-pill">${computeGpaGrade(gpa)}</span></td>
        <td class="mono">₹${Number(s.total_fee || 80000).toLocaleString()}</td>
        <td class="mono">₹${Number(s.paid_fee || 0).toLocaleString()}</td>
        <td>${statusBadge(fStatus)}</td>
        <td>
          <button class="btn btn-sm btn-outline" onclick="openAcademicEditModal(${s.id})">
            <i class="fas fa-pen"></i> Update
          </button>
        </td>
      </tr>`;
  }).join("");
}

function openAcademicEditModal(studentId) {
  const s = state.students.find(x => x.id === studentId);
  if (!s) return;
  document.getElementById("modalTitle").textContent = `Grades & Fees — ${s.name}`;
  const form = document.getElementById("modalForm");
  form.innerHTML = `
    <div class="form-group">
      <label for="acadGpaInput">GPA (0.00 - 4.00)</label>
      <input id="acadGpaInput" type="number" step="0.01" min="0" max="4" name="gpa" class="form-input" value="${s.gpa ?? 3.5}" required />
    </div>
    <div class="form-grid-2">
      <div class="form-group">
        <label for="acadTotalFeeInput">Total Tuition Fee (₹)</label>
        <input id="acadTotalFeeInput" type="number" min="0" name="total_fee" class="form-input" value="${s.total_fee ?? 80000}" required />
      </div>
      <div class="form-group">
        <label for="acadPaidFeeInput">Paid Amount (₹)</label>
        <input id="acadPaidFeeInput" type="number" min="0" name="paid_fee" class="form-input" value="${s.paid_fee ?? 0}" required />
      </div>
    </div>
    <div class="modal-footer">
      <button type="button" class="btn btn-outline" onclick="closeModal('crudModal')">Cancel</button>
      <button type="submit" class="btn btn-primary">Save Record</button>
    </div>
  `;

  form.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const fees = normalizeFeePayment(fd.get("total_fee"), fd.get("paid_fee"));
    s.gpa = clampGpa(fd.get("gpa"));
    s.total_fee = fees.total_fee;
    s.paid_fee = fees.paid_fee;
    saveState();
    closeModal("crudModal");
    renderAcademics();
    showToast("Grades & fee ledger updated.");
  };
  openModal("crudModal");
}

// -------------------- 9. Reports, CSV & JSON Backup --------------------
function getReportDataset(type) {
  if (type === "students") {
    return {
      title: "Student Directory Report",
      headers: ["ID", "Name", "Email", "Department", "Year", "Status", "Enrollment Date"],
      rows: state.students.map(s => [s.id, s.name, s.email, s.department, s.year, s.status, s.enrollment_date])
    };
  }
  if (type === "faculty") {
    return {
      title: "Faculty Roster Report",
      headers: ["ID", "Name", "Email", "Department", "Qualification", "Join Date"],
      rows: state.faculty.map(f => [f.id, f.name, f.email, f.department, f.qualification, f.join_date])
    };
  }
  if (type === "courses") {
    return {
      title: "Course Catalog Report",
      headers: ["Code", "Course Name", "Department", "Credits", "Faculty", "Schedule"],
      rows: state.courses.map(c => [c.code, c.name, c.department, c.credits, getFacultyName(c.faculty_id), c.schedule])
    };
  }
  if (type === "attendance") {
    return {
      title: "Attendance Summary Report",
      headers: ["Student", "Department", "Overall Attendance %", "Sessions Recorded"],
      rows: state.students.map(s => [
        s.name,
        s.department,
        computeOverallAttendance(s.id),
        state.attendance.filter(a => a.student_id === s.id).length
      ])
    };
  }
  return {
    title: "Fee & Grade Performance Report",
    headers: ["Student", "Department", "GPA", "Grade", "Total Fee", "Paid Fee", "Fee Status"],
    rows: state.students.map(s => [
      s.name,
      s.department,
      clampGpa(s.gpa ?? 3.5).toFixed(2),
      computeGpaGrade(s.gpa ?? 3.5),
      s.total_fee,
      s.paid_fee,
      computeFeeStatus(s)
    ])
  };
}

function renderReports() {
  const type = document.getElementById("reportTypeSelect").value;
  const data = getReportDataset(type);
  document.getElementById("reportTitle").textContent = data.title;
  document.getElementById("reportMeta").textContent = `Generated on ${new Date().toLocaleDateString()} · ${data.rows.length} records`;

  document.getElementById("reportTableHead").innerHTML =
    `<tr>${data.headers.map(h => `<th>${escapeHtml(h)}</th>`).join("")}</tr>`;
  document.getElementById("reportTableBody").innerHTML =
    data.rows.map(r => `<tr>${r.map(cell => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("");
}

function exportReportCSV() {
  const type = document.getElementById("reportTypeSelect").value;
  const data = getReportDataset(type);
  const csvLines = [
    data.headers.map(h => `"${String(h).replace(/"/g, '""')}"`).join(","),
    ...data.rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(","))
  ];
  const blob = new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `collegepro_${type}_report.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("CSV report downloaded.");
}

function exportBackupJSON() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `collegepro_backup_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("JSON backup exported.");
}

function importBackupJSON(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (!parsed || !Array.isArray(parsed.students) || !Array.isArray(parsed.departments)) {
        return showToast("Invalid backup JSON structure.", "error");
      }
      state = parsed;
      saveState();
      updateUserUI();
      navigateTo("dashboard");
      showToast("Backup restored successfully!");
    } catch {
      showToast("Failed to parse JSON backup file.", "error");
    }
  };
  reader.readAsText(file);
}

// -------------------- Notice & Event Modals + Deletion --------------------
function openNoticeModal() {
  document.getElementById("modalTitle").textContent = "Post Campus Notice";
  const form = document.getElementById("modalForm");
  form.innerHTML = `
    <div class="form-group">
      <label for="noticeTitleInput">Notice Title</label>
      <input id="noticeTitleInput" type="text" name="title" class="form-input" required />
    </div>
    <div class="form-group">
      <label for="noticeBodyInput">Details</label>
      <textarea id="noticeBodyInput" name="body" rows="3" class="form-textarea" required></textarea>
    </div>
    <div class="modal-footer">
      <button type="button" class="btn btn-outline" onclick="closeModal('crudModal')">Cancel</button>
      <button type="submit" class="btn btn-primary">Publish Notice</button>
    </div>
  `;
  form.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    state.notices.unshift({
      id: nextId(state.notices),
      title: fd.get("title").trim(),
      body: fd.get("body").trim(),
      date: new Date().toISOString().slice(0, 10)
    });
    saveState();
    closeModal("crudModal");
    renderDashboard();
    showToast("Notice published.");
  };
  openModal("crudModal");
}

function deleteNotice(id) {
  state.notices = state.notices.filter(n => n.id !== id);
  saveState();
  renderDashboard();
  showToast("Notice removed.");
}

function openEventModal() {
  document.getElementById("modalTitle").textContent = "Add Academic Event";
  const form = document.getElementById("modalForm");
  form.innerHTML = `
    <div class="form-group">
      <label for="eventTitleInput">Event Title</label>
      <input id="eventTitleInput" type="text" name="title" class="form-input" required />
    </div>
    <div class="form-grid-2">
      <div class="form-group">
        <label for="eventDateInput">Date</label>
        <input id="eventDateInput" type="date" name="date" class="form-input" value="${new Date().toISOString().slice(0, 10)}" required />
      </div>
      <div class="form-group">
        <label for="eventLocInput">Location</label>
        <input id="eventLocInput" type="text" name="location" class="form-input" placeholder="e.g. Auditorium" required />
      </div>
    </div>
    <div class="modal-footer">
      <button type="button" class="btn btn-outline" onclick="closeModal('crudModal')">Cancel</button>
      <button type="submit" class="btn btn-primary">Add Event</button>
    </div>
  `;
  form.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    state.events.push({
      id: nextId(state.events),
      title: fd.get("title").trim(),
      date: fd.get("date"),
      location: fd.get("location").trim()
    });
    saveState();
    closeModal("crudModal");
    renderDashboard();
    showToast("Event added to calendar.");
  };
  openModal("crudModal");
}

function deleteEvent(id) {
  state.events = state.events.filter(ev => ev.id !== id);
  saveState();
  renderDashboard();
  showToast("Event removed from calendar.");
}

// -------------------- Auth & Session --------------------
function openModal(id) {
  const el = document.getElementById(id);
  el.classList.add("show");
  el.setAttribute("aria-hidden", "false");
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (document.activeElement && el.contains(document.activeElement)) {
    document.activeElement.blur();
  }
  el.classList.remove("show");
  el.setAttribute("aria-hidden", "true");
}

function filterStudentsByStatus(status) {
  document.getElementById("studentStatusFilter").value = status;
  studentPage = 1;
  navigateTo("students");
}

function updateUserUI() {
  const user = state.currentUser || { name: "Guest", email: "Not signed in", role: "Visitor" };
  document.getElementById("currentUserName").textContent = user.name.split(" ")[0];
  const initials = user.name.split(" ").map(p => p[0]).join("").slice(0, 2).toUpperCase();
  document.getElementById("userAvatar").textContent = initials || "CP";

  const banner = document.getElementById("activeSessionBanner");
  if (banner) {
    banner.style.display = state.currentUser ? "flex" : "none";
    document.getElementById("sessionBannerName").textContent = user.name;
    document.getElementById("sessionBannerEmail").textContent = `${user.email || ""} · ${user.role}`;
  }
}

function logoutUser() {
  state.currentUser = null;
  saveState();
  updateUserUI();
  showToast("Signed out of active session.");
}

function initAuth() {
  const tabs = document.querySelectorAll(".auth-tab");
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const mode = tab.dataset.authTab;
      loginForm.classList.toggle("hidden", mode !== "login");
      registerForm.classList.toggle("hidden", mode !== "register");
    });
  });

  document.getElementById("logoutBtn").addEventListener("click", logoutUser);

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const found = state.users.find(u => u.email.toLowerCase() === email && u.password === password);
    if (!found) return showToast("Invalid email or password.", "error");
    state.currentUser = { name: found.name, email: found.email, role: found.role };
    saveState();
    updateUserUI();
    closeModal("authModal");
    showToast(`Welcome back, ${found.name}!`);
  });

  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const role = document.getElementById("regRole").value;
    const password = document.getElementById("regPassword").value;
    if (state.users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return showToast("Account with this email already exists.", "error");
    }
    const newUser = { name, email, role, password };
    state.users.push(newUser);
    state.currentUser = { name, email, role };
    saveState();
    updateUserUI();
    closeModal("authModal");
    showToast("Account created & signed in!");
  });
}

// -------------------- Theme, Shortcuts & Initialization --------------------
function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "dark") document.body.classList.add("dark");
  const icon = document.querySelector("#darkModeToggle i");
  const syncIcon = () => {
    icon.className = document.body.classList.contains("dark") ? "fas fa-sun" : "fas fa-moon";
  };
  syncIcon();

  document.getElementById("darkModeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem(THEME_KEY, document.body.classList.contains("dark") ? "dark" : "light");
    syncIcon();
  });
}

function bindEvents() {
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo(link.dataset.section);
    });
  });

  document.querySelectorAll("[data-goto]").forEach(btn => {
    btn.addEventListener("click", () => navigateTo(btn.dataset.goto));
  });

  document.getElementById("menuToggleBtn").addEventListener("click", openMobileSidebar);
  document.getElementById("closeSidebarBtn").addEventListener("click", closeMobileSidebar);
  document.getElementById("sidebarBackdrop").addEventListener("click", closeMobileSidebar);

  document.querySelectorAll(".close-modal").forEach(btn => {
    btn.addEventListener("click", () => closeModal(btn.dataset.close));
  });
  document.querySelectorAll(".modal-overlay").forEach(overlay => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.classList.remove("show");
    });
  });

  document.getElementById("openAuthModalBtn").addEventListener("click", () => openModal("authModal"));
  document.getElementById("userChipBtn").addEventListener("click", () => openModal("authModal"));

  // Dashboard tabbed Notices / Events switcher
  let activeBulletinTab = "notices";
  document.querySelectorAll("[data-dash-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-dash-tab]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeBulletinTab = btn.dataset.dashTab;
      document.getElementById("noticeListContainer").classList.toggle("hidden", activeBulletinTab !== "notices");
      document.getElementById("eventCalendarGrid").classList.toggle("hidden", activeBulletinTab !== "events");
    });
  });
  document.getElementById("dashAddBulletinBtn").addEventListener("click", () => {
    if (activeBulletinTab === "events") openEventModal();
    else openNoticeModal();
  });

  document.getElementById("resetDataBtn").addEventListener("click", () => {
    openConfirmModal("Reset Demo Data", "Restore all students, faculty, courses, and logs back to default sample data?", () => {
      state = getDefaultData();
      saveState();
      updateUserUI();
      navigateTo("dashboard");
      showToast("Demo data restored.");
    });
  });

  const termSelect = document.getElementById("academicTermSelect");
  termSelect.value = state.academicTerm || "Fall 2026";
  termSelect.addEventListener("change", (e) => {
    state.academicTerm = e.target.value;
    saveState();
    renderDashboard();
    showToast(`Switched active term to ${state.academicTerm}`);
  });

  document.getElementById("exportJsonBtn").addEventListener("click", exportBackupJSON);
  document.getElementById("importJsonInput").addEventListener("change", (e) => importBackupJSON(e.target.files[0]));

  document.getElementById("globalSearchInput").addEventListener("input", (e) => {
    const q = e.target.value.trim();
    if (!q) return;
    document.getElementById("studentSearchInput").value = q;
    studentPage = 1;
    navigateTo("students");
  });

  // Keyboard shortcuts: Ctrl+K for search, Escape to close modals
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      document.getElementById("globalSearchInput").focus();
    } else if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay.show").forEach(m => m.classList.remove("show"));
    }
  });

  // Sortable student columns
  document.querySelectorAll("#students th.sortable").forEach(th => {
    th.addEventListener("click", () => {
      const key = th.dataset.sort;
      if (studentSort.key === key) studentSort.asc = !studentSort.asc;
      else {
        studentSort.key = key;
        studentSort.asc = true;
      }
      renderStudents();
    });
  });

  document.getElementById("quickEnrollBtn").addEventListener("click", () => openStudentModal());
  document.getElementById("addStudentBtn").addEventListener("click", () => openStudentModal());
  document.getElementById("studentSearchInput").addEventListener("input", () => { studentPage = 1; renderStudents(); });
  document.getElementById("studentDeptFilter").addEventListener("change", () => { studentPage = 1; renderStudents(); });
  document.getElementById("studentStatusFilter").addEventListener("change", () => { studentPage = 1; renderStudents(); });

  document.getElementById("addFacultyBtn").addEventListener("click", () => openFacultyModal());
  document.getElementById("facultySearchInput").addEventListener("input", renderFaculty);
  document.getElementById("facultyDeptFilter").addEventListener("change", renderFaculty);

  document.getElementById("addCourseBtn").addEventListener("click", () => openCourseModal());
  document.getElementById("courseSearchInput").addEventListener("input", renderCourses);
  document.getElementById("courseDeptFilter").addEventListener("change", renderCourses);

  document.getElementById("addDeptBtn").addEventListener("click", () => openDeptModal());
  document.getElementById("deptSearchInput").addEventListener("input", renderDepartments);

  document.getElementById("attendanceCourseSelect").addEventListener("change", renderAttendanceTable);
  document.getElementById("attendanceDateInput").addEventListener("change", renderAttendanceTable);
  document.getElementById("markAllPresentBtn").addEventListener("click", () => {
    document.querySelectorAll(".att-status-select").forEach(s => (s.value = "Present"));
  });
  document.getElementById("saveAttendanceBtn").addEventListener("click", saveAttendanceSession);

  document.getElementById("timetableDeptFilter").addEventListener("change", renderTimetable);
  document.getElementById("addTimetableBtn").addEventListener("click", openTimetableModal);

  document.getElementById("academicsSearchInput").addEventListener("input", renderAcademics);
  document.getElementById("feeStatusFilter").addEventListener("change", renderAcademics);

  document.getElementById("reportTypeSelect").addEventListener("change", renderReports);
  document.getElementById("exportCsvBtn").addEventListener("click", exportReportCSV);
  document.getElementById("exportPdfBtn").addEventListener("click", () => window.print());
}

// -------------------- Bootstrap --------------------
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initAuth();
  updateUserUI();
  bindEvents();
  navigateTo("dashboard");
});
