// ─────────────────────────────────────────────────────────────
// app/page.js  →  Home Page  ("/")
//
// This page demonstrates ALL the assignment requirements:
//
//  ✅ REQUIREMENT 1: Paragraph that changes size on different devices
//     → Uses text-sm / md:text-base / lg:text-lg / xl:text-xl
//
//  ✅ REQUIREMENT 2: Background color changes with screen size
//     → bg-blue-100 (mobile) / md:bg-green-100 (tablet) / lg:bg-red-100 (desktop)
//
//  ✅ REQUIREMENT 3: Two boxes stacked on mobile, side-by-side on desktop
//     → flex-col on mobile / md:flex-row on desktop
//
//  ✅ REQUIREMENT 4: Grid that changes columns
//     → grid-cols-1 / sm:grid-cols-2 / lg:grid-cols-3 / xl:grid-cols-4
//
//  ✅ DARK MODE 1: Dark mode colors using dark: prefix
//  ✅ DARK MODE 2: Toggle button is in the Navbar (see components/Navbar.js)
// ─────────────────────────────────────────────────────────────

import Hero from '../components/Hero';
import Card from '../components/Card';
import Link from 'next/link';
import Button from '../components/Button';

export default function HomePage() {
  // ── Course/Subject data for the changing grid ────────────
  const subjects = [
    { title: 'Mathematics',      icon: '➕', color: 'blue',  desc: 'Algebra, Geometry, Calculus and more.' },
    { title: 'English Language', icon: '📖', color: 'green', desc: 'Literature, grammar, and writing skills.' },
    { title: 'Biology',          icon: '🔬', color: 'red',   desc: 'Life sciences and lab experiments.' },
    { title: 'Physics',          icon: '⚡', color: 'gold',  desc: 'Mechanics, electricity, and waves.' },
    { title: 'Chemistry',        icon: '🧪', color: 'blue',  desc: 'Elements, reactions, and bonding.' },
    { title: 'History',          icon: '🏛️', color: 'green', desc: 'World and national history studies.' },
    { title: 'Geography',        icon: '🌍', color: 'red',   desc: 'Physical and human geography.' },
    { title: 'Computer Science', icon: '💻', color: 'gold',  desc: 'Coding, databases, and networking.' },
  ];

  return (
    // ── Page root wrapper ───────────────────────────────────
    // No extra background here — the body bg-gray-50 shows through
    <div>

      {/* ════════════════════════════════════════════════════
          HERO SECTION
          The big banner at the top (in components/Hero.js)
          Already includes the responsive headline text
          ════════════════════════════════════════════════════ */}
      <Hero />


      {/* ════════════════════════════════════════════════════
          ASSIGNMENT REQUIREMENT 2:
          Background colour changes with screen size.
          ─ Mobile (default):        bg-blue-100  → Blue
          ─ Tablet (md: 768px+):     md:bg-green-100 → Green
          ─ Desktop (lg: 1024px+):   lg:bg-red-100 → Red

          Dark mode versions:
          ─ Mobile dark:             dark:bg-blue-950
          ─ Tablet dark:             dark:md:bg-green-950
          ─ Desktop dark:            dark:lg:bg-red-950
          ════════════════════════════════════════════════════ */}
      <section className="
        bg-blue-100
        md:bg-green-100
        lg:bg-red-100
        dark:bg-blue-950
        dark:md:bg-green-950
        dark:lg:bg-red-950
        transition-colors duration-500
        py-10 px-4 sm:px-6 lg:px-8
      ">
        <div className="max-w-7xl mx-auto">

          {/* Section label that tells user what's happening */}
          <div className="text-center mb-6">
            <span className="inline-block px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-white/60 dark:bg-black/30 text-gray-800 dark:text-gray-200 shadow-sm mb-3">
              📱 Assignment Requirement 2
            </span>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-gray-800 dark:text-gray-100">
              Background Changes with Screen Size
            </h2>
            {/* ── Labels showing current breakpoint colour ──── */}
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              <span className="md:hidden">📱 Mobile → Blue Background</span>
              <span className="hidden md:block lg:hidden">📟 Tablet → Green Background</span>
              <span className="hidden lg:block">🖥️ Desktop → Red Background</span>
            </p>
          </div>


          {/* ════════════════════════════════════════════════
              ASSIGNMENT REQUIREMENT 1:
              Paragraph that changes text SIZE on different devices.
              ─ text-sm      → Mobile (320px – 639px)
              ─ sm:text-base → Small (640px – 767px)
              ─ md:text-lg   → Tablet (768px – 1023px)
              ─ lg:text-xl   → Desktop (1024px – 1279px)
              ─ xl:text-2xl  → Large desktop (1280px+)
              ════════════════════════════════════════════════ */}
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow mb-8">
            <span className="inline-block mb-3 text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              📝 Requirement 1 — Responsive Text Size
            </span>
            {/* THE RESPONSIVE PARAGRAPH ───────────────────── */}
            <p className="
              text-sm
              sm:text-base
              md:text-lg
              lg:text-xl
              xl:text-2xl
              text-gray-700 dark:text-gray-200
              leading-relaxed font-body
            ">
              🎓 At <strong>EduBright Academy</strong>, we believe every student has unlimited potential. Our experienced faculty, modern facilities, and holistic curriculum are designed to nurture intellectual curiosity, build strong character, and prepare learners for the challenges of tomorrow's world. This text grows larger as your screen gets bigger — resize your browser to see it in action!
            </p>

            {/* Visual guide showing current text size */}
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="sm:hidden px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded font-bold">📱 text-sm (Mobile)</span>
              <span className="hidden sm:block md:hidden px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded font-bold">📱 text-base (Small)</span>
              <span className="hidden md:block lg:hidden px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 rounded font-bold">📟 text-lg (Tablet)</span>
              <span className="hidden lg:block xl:hidden px-2 py-1 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 rounded font-bold">🖥️ text-xl (Desktop)</span>
              <span className="hidden xl:block px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded font-bold">🖥️ text-2xl (Large Desktop)</span>
            </div>
          </div>


          {/* ════════════════════════════════════════════════
              ASSIGNMENT REQUIREMENT 3:
              Two boxes that STACK on mobile, SIDE-BY-SIDE on desktop.
              ─ flex-col     → Mobile: boxes stack vertically
              ─ md:flex-row  → Tablet/Desktop: boxes line up side by side
              ════════════════════════════════════════════════ */}
          <div className="mb-2">
            <span className="inline-block mb-4 text-xs font-bold uppercase tracking-widest text-green-700 dark:text-green-400">
              📦 Requirement 3 — Two Boxes: Stack on Mobile, Side-by-Side on Desktop
            </span>

            {/* ── Two-box flex container ──────────────────────
                flex-col: on mobile → boxes stack TOP to BOTTOM
                md:flex-row: on tablet+ → boxes go LEFT to RIGHT
                gap-4: space between the two boxes               */}
            <div className="flex flex-col md:flex-row gap-4">

              {/* ── Box 1: Announcements ───────────────────── */}
              {/* flex-1: each box takes equal available width   */}
              <div className="flex-1 bg-blue-600 dark:bg-blue-800 text-white rounded-2xl p-6 shadow-lg">
                <h3 className="font-heading font-bold text-xl mb-3">📢 Announcements</h3>
                <ul className="space-y-2 text-sm text-blue-100">
                  <li>📅 Term 2 exams begin March 10</li>
                  <li>🏆 Science fair submissions open now</li>
                  <li>⚽ Sports day is April 5 — all students participate</li>
                  <li>📚 Library extended hours: 7AM – 6PM</li>
                </ul>
                <div className="mt-4 text-xs text-blue-200">
                  📱 On mobile: this box stacks above the blue one<br/>
                  🖥️ On desktop: sits side-by-side with Events box
                </div>
              </div>

              {/* ── Box 2: Upcoming Events ─────────────────── */}
              <div className="flex-1 bg-green-600 dark:bg-green-800 text-white rounded-2xl p-6 shadow-lg">
                <h3 className="font-heading font-bold text-xl mb-3">📅 Upcoming Events</h3>
                <ul className="space-y-2 text-sm text-green-100">
                  <li>🎭 Drama Club performance — Feb 28</li>
                  <li>👨‍👩‍👦 Parent-Teacher Day — March 3</li>
                  <li>🌿 Environmental Week — March 17–21</li>
                  <li>🎓 Graduation ceremony — June 30</li>
                </ul>
                <div className="mt-4 text-xs text-green-200">
                  📱 On mobile: this box stacks below the blue one<br/>
                  🖥️ On desktop: sits side-by-side with Announcements box
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════
          ASSIGNMENT REQUIREMENT 4:
          Grid that CHANGES COLUMNS based on screen size.
          ─ grid-cols-1     → Mobile (1 column)
          ─ sm:grid-cols-2  → Small (2 columns)
          ─ lg:grid-cols-3  → Desktop (3 columns)
          ─ xl:grid-cols-4  → Large desktop (4 columns)
          ════════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Section header */}
        <div className="text-center mb-10">
          <span className="inline-block mb-3 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300">
            📚 Requirement 4 — Changing Column Grid
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-800 dark:text-gray-100 mb-2">
            Our Subjects
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto text-sm md:text-base">
            1 column on mobile → 2 on small → 3 on desktop → 4 on large desktop
          </p>

          {/* Breakpoint indicator */}
          <div className="mt-3 text-xs font-bold text-gray-500">
            <span className="sm:hidden">📱 1 Column (Mobile)</span>
            <span className="hidden sm:block lg:hidden">📱 2 Columns (Small)</span>
            <span className="hidden lg:block xl:hidden">🖥️ 3 Columns (Desktop)</span>
            <span className="hidden xl:block">🖥️ 4 Columns (Large Desktop)</span>
          </div>
        </div>

        {/* ── THE CHANGING GRID ──────────────────────────────
            grid: enables CSS grid
            grid-cols-1: 1 column on mobile (default)
            sm:grid-cols-2: 2 columns at 640px+
            lg:grid-cols-3: 3 columns at 1024px+
            xl:grid-cols-4: 4 columns at 1280px+
            gap-5: 20px gap between all grid cells
         ─────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {subjects.map((subject) => (
            // Each Card component fills one grid cell
            <Card
              key={subject.title}
              title={subject.title}
              description={subject.desc}
              icon={subject.icon}
              color={subject.color}
            />
          ))}
        </div>
      </section>


      {/* ════════════════════════════════════════════════════
          DARK MODE SECTION
          Shows dark mode is applied — dark: prefix classes
          ════════════════════════════════════════════════════ */}
      <section className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
        <div className="max-w-7xl mx-auto text-center">
          <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
            🌙 Dark Mode Feature
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 dark:text-white mb-4">
            Dark Mode is Built In
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-sm md:text-base mb-8">
            Every page adapts seamlessly to dark mode. Use the <strong>🌙 button in the Navbar</strong> to toggle between light and dark mode. All colours, backgrounds, and text adapt automatically using Tailwind&apos;s <code className="bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded text-xs font-mono">dark:</code> prefix.
          </p>

          {/* Dark mode colour demonstration boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {[
              { label: 'Light bg',    light: 'bg-white text-gray-900',              dark: 'dark:bg-gray-800 dark:text-gray-100',         demo: '⬜' },
              { label: 'Card bg',     light: 'bg-gray-100 text-gray-700',            dark: 'dark:bg-gray-700 dark:text-gray-200',         demo: '🔲' },
              { label: 'Navbar bg',   light: 'bg-blue-900 text-white',               dark: 'dark:bg-gray-950 dark:text-gray-100',         demo: '🔷' },
            ].map(({ label, light, dark, demo }) => (
              <div key={label} className={`p-4 rounded-xl shadow font-semibold text-sm ${light} ${dark} border border-gray-200 dark:border-gray-600`}>
                <div className="text-2xl mb-2">{demo}</div>
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════
          CALL TO ACTION BANNER
          ════════════════════════════════════════════════════ */}
      <section className="bg-blue-900 dark:bg-gray-950 py-16 px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-4">
          Ready to Join Us?
        </h2>
        <p className="text-blue-200 dark:text-gray-400 max-w-xl mx-auto mb-8 text-sm md:text-base">
          Applications for the 2025/2026 academic year are now open. Limited spaces available.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/admissions">
            <Button variant="primary" size="lg" className="bg-yellow-400 hover:bg-yellow-300 text-blue-900 w-full sm:w-auto">
              Apply for Admission 🎓
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="ghost" size="lg" className="border-white text-white hover:bg-white hover:text-blue-900 w-full sm:w-auto">
              Contact Us ✉️
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
