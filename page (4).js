// ─────────────────────────────────────────────────────────────
// app/layout.js
// The ROOT LAYOUT — wraps every single page in the app.
// This is where we:
//   - Set the <html> and <body> attributes
//   - Import Tailwind (via globals.css)
//   - Add the Navbar and Footer that appear on every page
//   - Set page metadata (title, description)
// ─────────────────────────────────────────────────────────────

// Import global styles — Tailwind base, components, utilities
import './globals.css';

// Import shared layout components
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// ── Page metadata (shows in browser tab + SEO) ─────────────
export const metadata = {
  title:       'EduBright Academy — School App',
  description: 'A full school management and information app for EduBright Academy.',
};

export default function RootLayout({ children }) {
  return (
    // ── <html> element ─────────────────────────────────────
    // lang="en": accessibility + SEO language declaration
    // NO 'dark' class here by default → light mode on load
    // The Navbar's toggleDarkMode() adds/removes 'dark' class
    <html lang="en">

      {/* ── <body> element ──────────────────────────────────── */}
      {/* min-h-screen: at least full viewport height           */}
      {/* flex flex-col: children stack vertically              */}
      {/* bg-gray-50 / dark:bg-gray-900: page background        */}
      {/* text-gray-900 / dark:text-gray-100: default text color*/}
      {/* font-body: applies our custom Trebuchet MS font stack  */}
      {/* transition-colors duration-300: smooth dark mode swap  */}
      <body className="
        min-h-screen flex flex-col
        bg-gray-50 dark:bg-gray-900
        text-gray-900 dark:text-gray-100
        font-body
        transition-colors duration-300
      ">

        {/* ── NAVBAR: shown at top of every page ──────────── */}
        <Navbar />

        {/* ── MAIN content area ───────────────────────────── */}
        {/* flex-1: grows to fill available space              */}
        {/* so Footer always stays at the bottom               */}
        <main className="flex-1">
          {children}
        </main>

        {/* ── FOOTER: shown at bottom of every page ────────── */}
        <Footer />

      </body>
    </html>
  );
}
