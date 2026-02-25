// ─────────────────────────────────────────────────────────────
// app/about/page.js  →  About Page  ("/about")
// Describes the school's mission, values, history, and team.
// Fully responsive: single column on mobile, multi-col on desktop.
// ─────────────────────────────────────────────────────────────

import Card from '../../components/Card';
import Button from '../../components/Button';
import Link from 'next/link';

// Page metadata for browser tab / SEO
export const metadata = {
  title: 'About Us — EduBright Academy',
};

export default function AboutPage() {

  // ── Core values data ─────────────────────────────────────
  const values = [
    { icon: '🎯', title: 'Excellence',  desc: 'We pursue the highest academic and personal standards in everything we do.', color: 'blue'  },
    { icon: '🤝', title: 'Integrity',   desc: 'Honesty, transparency, and ethical behaviour guide our community.', color: 'green' },
    { icon: '🌱', title: 'Growth',      desc: 'Every student and staff member is supported in continuous development.', color: 'red'   },
    { icon: '🌍', title: 'Inclusion',   desc: 'We celebrate diversity and create a welcoming space for all learners.', color: 'gold'  },
  ];

  // ── Leadership team data ──────────────────────────────────
  const team = [
    { name: 'Dr. Amaka Obi',       role: 'Principal',             emoji: '👩‍💼' },
    { name: 'Mr. Chukwu Ikenna',   role: 'Vice Principal',        emoji: '👨‍💼' },
    { name: 'Mrs. Fatima Bello',   role: 'Head of Academics',     emoji: '👩‍🏫' },
    { name: 'Mr. Emeka Eze',       role: 'Head of Student Affairs', emoji: '👨‍🏫' },
    { name: 'Miss Grace Adeyemi',  role: 'Guidance Counsellor',   emoji: '🧑‍💼' },
    { name: 'Mr. Tunde Lawal',     role: 'Director of Sports',    emoji: '🏃‍♂️' },
  ];

  return (
    <div>

      {/* ── Page header banner ──────────────────────────────── */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 dark:from-gray-950 dark:to-gray-800 py-16 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-heading font-bold text-4xl md:text-5xl text-white mb-4">About EduBright</h1>
        <p className="text-blue-200 dark:text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
          Building leaders, thinkers, and citizens since 1998.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* ── Mission & History section: 2 cols on md+ ────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

          {/* History */}
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">Our Story</span>
            <h2 className="font-heading font-bold text-3xl text-gray-900 dark:text-gray-100 mt-2 mb-4">A Legacy of Learning</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              Founded in 1998 by a group of dedicated educators, EduBright Academy started with just 120 students and a vision: to create a school where every child is seen, heard, and challenged to grow.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Over 25 years, we have grown to serve over 1,200 students across nursery, primary, junior secondary, and senior secondary levels — consistently ranking among the top schools in Abuja.
            </p>
          </div>

          {/* Mission */}
          <div className="bg-blue-50 dark:bg-blue-950 rounded-2xl p-8 border border-blue-100 dark:border-blue-900">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="font-heading font-bold text-xl text-blue-900 dark:text-blue-300 mb-3">Our Mission</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
              To provide a world-class, values-driven education that equips every student with the knowledge, skills, and character to thrive in a complex, interconnected world.
            </p>
            <div className="border-t border-blue-200 dark:border-blue-800 pt-4 mt-4">
              <h3 className="font-heading font-bold text-xl text-blue-900 dark:text-blue-300 mb-2">Our Vision</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                To be the leading school in Nigeria for academic excellence, moral development, and holistic education.
              </p>
            </div>
          </div>
        </div>

        {/* ── Core values grid ─────────────────────────────────── */}
        <div>
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-green-600 dark:text-green-400">What We Stand For</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 dark:text-gray-100 mt-2">Our Core Values</h2>
          </div>
          {/* 1 col → 2 cols sm → 4 cols lg */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v) => (
              <Card key={v.title} title={v.title} description={v.desc} icon={v.icon} color={v.color} />
            ))}
          </div>
        </div>

        {/* ── Leadership team grid ──────────────────────────────── */}
        <div>
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-red-600 dark:text-red-400">Meet the Team</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 dark:text-gray-100 mt-2">Leadership</h2>
          </div>
          {/* 1 col → 2 cols → 3 cols */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 flex items-center gap-4 border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow"
              >
                {/* Avatar circle */}
                <div className="w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-3xl flex-shrink-0">
                  {member.emoji}
                </div>
                <div>
                  <p className="font-heading font-bold text-gray-900 dark:text-gray-100">{member.name}</p>
                  <p className="text-sm text-blue-600 dark:text-blue-400">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── CTA to admissions ─────────────────────────────────── */}
        <div className="text-center">
          <Link href="/admissions">
            <Button variant="primary" size="lg">View Admission Requirements 📋</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
