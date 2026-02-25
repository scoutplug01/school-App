// ─────────────────────────────────────────────────────────────
// services/api.js
// API service layer for the school app.
// All data-fetching functions live here, keeping components clean.
// In this frontend-only version, they return mock data.
// In production, replace the mock returns with real fetch() calls.
// ─────────────────────────────────────────────────────────────

import { sampleStudents } from '../features/students';
import { sampleTeachers } from '../features/teachers';
import { courses }        from '../features/courses';

// ── Simulate async network delay ─────────────────────────────
const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

// ── Student endpoints ─────────────────────────────────────────

// Get all students
export async function fetchStudents() {
  await delay();
  return sampleStudents;
}

// Get one student by ID
export async function fetchStudentById(id) {
  await delay();
  return sampleStudents.find((s) => s.id === id) || null;
}

// ── Teacher endpoints ─────────────────────────────────────────

// Get all teachers
export async function fetchTeachers() {
  await delay();
  return sampleTeachers;
}

// ── Course endpoints ──────────────────────────────────────────

// Get all courses
export async function fetchCourses() {
  await delay();
  return courses;
}

// ── Notice/Announcements endpoint ────────────────────────────

// Get latest school announcements
export async function fetchAnnouncements() {
  await delay();
  return [
    { id: 1, title: 'Term 2 exams begin March 10',         date: '2025-02-20', urgent: true  },
    { id: 2, title: 'Science fair submissions now open',   date: '2025-02-18', urgent: false },
    { id: 3, title: 'Sports day is April 5',               date: '2025-02-15', urgent: false },
    { id: 4, title: 'Library extended hours: 7AM – 6PM',   date: '2025-02-10', urgent: false },
  ];
}
