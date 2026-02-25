// ─────────────────────────────────────────────────────────────
// types/index.js
// Type definitions (JSDoc format) for the school app.
// These are used for documentation and IDE autocomplete.
// In a TypeScript project, these would be .ts interface files.
// ─────────────────────────────────────────────────────────────

/**
 * @typedef {Object} Student
 * @property {string} id          - Unique student ID (e.g. 'S001')
 * @property {string} name        - Full name of the student
 * @property {string} class       - Class/form (e.g. 'JSS 3A')
 * @property {number} age         - Student age in years
 * @property {'Male'|'Female'} gender - Gender
 * @property {'Active'|'Suspended'|'Graduated'} status - Enrolment status
 */

/**
 * @typedef {Object} Teacher
 * @property {string} id          - Unique teacher ID (e.g. 'T001')
 * @property {string} name        - Full name of the teacher
 * @property {string} subject     - Primary subject they teach
 * @property {string[]} classes   - List of classes they teach
 */

/**
 * @typedef {Object} Course
 * @property {string} id          - Course code (e.g. 'C01')
 * @property {string} name        - Course name
 * @property {'All'|'JSS'|'SSS'} level - School level
 * @property {string} icon        - Emoji icon
 * @property {number} credits     - Credit hours per week
 */

/**
 * @typedef {Object} User
 * @property {string} id          - User ID
 * @property {string} name        - Display name
 * @property {'student'|'teacher'|'admin'|'parent'} role - User role
 * @property {string} email       - Email address
 */

/**
 * @typedef {Object} Announcement
 * @property {number} id          - Announcement ID
 * @property {string} title       - Announcement text
 * @property {string} date        - ISO date string
 * @property {boolean} urgent     - Whether to highlight as urgent
 */

// Export nothing — this file is for JSDoc type definitions only
export {};
