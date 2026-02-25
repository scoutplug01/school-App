// ─────────────────────────────────────────────────────────────
// app/portal/page.js  →  Student Portal  ("/portal")
// COMPLETE VERSION — all sidebar menu items now have sections:
//   ✅ Dashboard  ✅ My Courses  ✅ Timetable  ✅ Results
//   ✅ Attendance  ✅ Assignments  ✅ Fees  ✅ Messages
// ─────────────────────────────────────────────────────────────
import Sidebar from '../../components/Sidebar';
import Card from '../../components/Card';

export const metadata = { title: 'Student Portal — EduBright Academy' };

export default function PortalPage() {

  const portalLinks = [
    { label: 'Dashboard',   href: '#dashboard',   icon: '🏠' },
    { label: 'My Courses',  href: '#courses',     icon: '📚' },
    { label: 'Timetable',   href: '#timetable',   icon: '🗓️' },
    { label: 'Results',     href: '#results',     icon: '📊' },
    { label: 'Attendance',  href: '#attendance',  icon: '✅' },
    { label: 'Assignments', href: '#assignments', icon: '📝' },
    { label: 'Fees',        href: '#fees',        icon: '💳' },
    { label: 'Messages',    href: '#messages',    icon: '✉️' },
  ];

  const myCourses = [
    { name: 'Mathematics',      teacher: 'Mrs. Fatima Bello',  progress: 72, icon: '➕', color: 'blue'  },
    { name: 'English Language', teacher: 'Mr. Emeka Eze',      progress: 85, icon: '📖', color: 'green' },
    { name: 'Biology',          teacher: 'Dr. Nkechi Obi',     progress: 90, icon: '🔬', color: 'red'   },
    { name: 'Physics',          teacher: 'Mr. Tunde Lawal',    progress: 65, icon: '⚡', color: 'gold'  },
    { name: 'Chemistry',        teacher: 'Miss Grace Adeyemi', progress: 78, icon: '🧪', color: 'blue'  },
    { name: 'Computer Science', teacher: 'Mr. Bola Adewale',   progress: 88, icon: '💻', color: 'green' },
  ];

  const timetable = [
    { period: '1 (8:00–9:00)',    mon: 'Maths',        tue: 'English',   wed: 'Biology',     thu: 'Physics',      fri: 'Chemistry'   },
    { period: '2 (9:00–10:00)',   mon: 'English',      tue: 'Maths',     wed: 'Chemistry',   thu: 'Biology',      fri: 'Maths'       },
    { period: '3 (10:30–11:30)',  mon: 'Physics',      tue: 'History',   wed: 'Maths',       thu: 'Chemistry',    fri: 'English'     },
    { period: '4 (11:30–12:30)',  mon: 'Computer Sc.', tue: 'Geography', wed: 'English',     thu: 'Computer Sc.', fri: 'History'     },
  ];

  const results = [
    { subject: 'Mathematics',      score: 87, grade: 'A' },
    { subject: 'English Language', score: 79, grade: 'B' },
    { subject: 'Biology',          score: 92, grade: 'A' },
    { subject: 'Physics',          score: 75, grade: 'B' },
    { subject: 'Chemistry',        score: 83, grade: 'A' },
    { subject: 'History',          score: 68, grade: 'C' },
  ];

  const attendanceWeeks = [
    { week: 'Week 1 (Jan 6–10)',   present: 5, absent: 0, status: 'Perfect' },
    { week: 'Week 2 (Jan 13–17)',  present: 4, absent: 1, status: 'Good'    },
    { week: 'Week 3 (Jan 20–24)',  present: 5, absent: 0, status: 'Perfect' },
    { week: 'Week 4 (Jan 27–31)', present: 3, absent: 2, status: 'Fair'    },
    { week: 'Week 5 (Feb 3–7)',    present: 5, absent: 0, status: 'Perfect' },
    { week: 'Week 6 (Feb 10–14)', present: 4, absent: 1, status: 'Good'    },
  ];

  const assignments = [
    { title: 'Algebra Problem Set 4',    subject: 'Maths',     due: 'Mar 5, 2025',  status: 'Pending',   score: null    },
    { title: 'Essay: Climate Change',    subject: 'English',   due: 'Mar 3, 2025',  status: 'Submitted', score: null    },
    { title: 'Cell Structure Diagram',   subject: 'Biology',   due: 'Feb 28, 2025', status: 'Graded',    score: '18/20' },
    { title: "Newton's Laws Quiz",       subject: 'Physics',   due: 'Feb 25, 2025', status: 'Graded',    score: '15/20' },
    { title: 'Python Calculator Project',subject: 'Comp Sc.', due: 'Mar 8, 2025',  status: 'Pending',   score: null    },
    { title: 'Periodic Table Research',  subject: 'Chemistry', due: 'Feb 20, 2025', status: 'Graded',    score: '19/20' },
  ];

  const feesData = [
    { term: 'Term 1 2024/25', amount: '₦200,000', paid: '₦200,000', balance: '₦0',       status: 'Paid',    date: 'Sep 3, 2024' },
    { term: 'Term 2 2024/25', amount: '₦200,000', paid: '₦100,000', balance: '₦100,000', status: 'Partial', date: 'Jan 8, 2025' },
    { term: 'Term 3 2024/25', amount: '₦200,000', paid: '₦0',       balance: '₦200,000', status: 'Unpaid',  date: '—'           },
  ];

  const messages = [
    { from: 'Mrs. Fatima Bello', role: 'Maths Teacher',   time: '2h ago', msg: 'Please submit your assignment before Friday.', read: false },
    { from: 'School Admin',      role: 'Administration',  time: '1d ago', msg: 'Parent-Teacher Day is scheduled for March 3.',  read: false },
    { from: 'Mr. Emeka Eze',     role: 'English Teacher', time: '2d ago', msg: 'Great work on your essay! Keep it up.',         read: true  },
    { from: 'Dr. Nkechi Obi',    role: 'Biology Teacher', time: '3d ago', msg: 'The lab report is due next week.',              read: true  },
    { from: 'School Counsellor', role: 'Guidance',        time: '4d ago', msg: 'Your career guidance session is booked.',       read: true  },
  ];

  return (
    <div>
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 dark:from-gray-950 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-heading font-bold text-3xl md:text-4xl text-white">Student Portal</h1>
            <p className="text-blue-200 dark:text-gray-400 text-sm md:text-base mt-1">Welcome back, Amara Okonkwo 👋 — JSS 3A</p>
          </div>
          <div className="flex gap-3 flex-wrap">
            {[
              { label: 'Attendance', value: '94%',   bg: 'bg-green-500'  },
              { label: 'Average',    value: '80.7',  bg: 'bg-yellow-500' },
              { label: 'Messages',   value: '2 New', bg: 'bg-red-500'    },
            ].map((s) => (
              <div key={s.label} className={`${s.bg} text-white rounded-xl px-4 py-2 text-center min-w-[80px]`}>
                <div className="font-bold text-lg leading-none">{s.value}</div>
                <div className="text-xs opacity-80 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row gap-8">

          {/* Sticky sidebar on desktop */}
          <div className="md:sticky md:top-20 md:self-start">
            <Sidebar links={portalLinks} title="Portal Menu" />
          </div>

          {/* All content sections */}
          <div className="flex-1 space-y-14">

            {/* ── DASHBOARD ── */}
            <section id="dashboard">
              <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-gray-100 mb-6">🏠 Dashboard Overview</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { icon: '📚', label: 'Subjects',       value: '6',   color: 'blue'  },
                  { icon: '✅', label: 'Attendance',      value: '94%', color: 'green' },
                  { icon: '📊', label: 'Average Score',   value: '80.7',color: 'gold'  },
                  { icon: '📝', label: 'Assignments Due', value: '2',   color: 'red'   },
                ].map((stat) => (
                  <Card key={stat.label} title={stat.label} icon={stat.icon} color={stat.color}>
                    <p className="text-2xl font-heading font-bold text-gray-800 dark:text-gray-200">{stat.value}</p>
                  </Card>
                ))}
              </div>
            </section>

            {/* ── MY COURSES ── */}
            <section id="courses">
              <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-gray-100 mb-6">📚 My Courses</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {myCourses.map(({ name, teacher, progress, icon, color }) => {
                  const barColor = progress >= 80 ? 'bg-green-500' : progress >= 65 ? 'bg-yellow-500' : 'bg-red-500';
                  const iconBg = color === 'blue' ? 'bg-blue-100 dark:bg-blue-900' : color === 'green' ? 'bg-green-100 dark:bg-green-900' : color === 'red' ? 'bg-red-100 dark:bg-red-900' : 'bg-yellow-100 dark:bg-yellow-900';
                  return (
                    <div key={name} className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${iconBg}`}>{icon}</div>
                        <h3 className="font-heading font-bold text-gray-900 dark:text-gray-100 text-sm">{name}</h3>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">👩‍🏫 {teacher}</p>
                      <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                        <span>Progress</span><span className="font-bold">{progress}%</span>
                      </div>
                      <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                        <div className={`h-2 rounded-full ${barColor} transition-all`} style={{ width: `${progress}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* ── TIMETABLE ── */}
            <section id="timetable">
              <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-gray-100 mb-6">🗓️ Weekly Timetable</h2>
              <div className="overflow-x-auto rounded-xl shadow">
                <table className="w-full min-w-max text-sm">
                  <thead className="bg-blue-800 dark:bg-gray-700 text-white">
                    <tr>{['Period','Monday','Tuesday','Wednesday','Thursday','Friday'].map((h) => <th key={h} className="px-4 py-3 text-left font-semibold whitespace-nowrap">{h}</th>)}</tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-100 dark:divide-gray-700">
                    {timetable.map((row, i) => (
                      <tr key={i} className={i % 2 === 0 ? '' : 'bg-blue-50 dark:bg-gray-750'}>
                        <td className="px-4 py-3 text-xs font-bold text-blue-700 dark:text-blue-400 whitespace-nowrap">{row.period}</td>
                        <td className="px-4 py-3 text-gray-800 dark:text-gray-200 whitespace-nowrap">{row.mon}</td>
                        <td className="px-4 py-3 text-gray-800 dark:text-gray-200 whitespace-nowrap">{row.tue}</td>
                        <td className="px-4 py-3 text-gray-800 dark:text-gray-200 whitespace-nowrap">{row.wed}</td>
                        <td className="px-4 py-3 text-gray-800 dark:text-gray-200 whitespace-nowrap">{row.thu}</td>
                        <td className="px-4 py-3 text-gray-800 dark:text-gray-200 whitespace-nowrap">{row.fri}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* ── RESULTS ── */}
            <section id="results">
              <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-gray-100 mb-6">📊 Term Results</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {results.map(({ subject, score, grade }) => (
                  <div key={subject} className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow border border-gray-100 dark:border-gray-700">
                    <p className="font-semibold text-gray-800 dark:text-gray-200 mb-3">{subject}</p>
                    <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2 mb-2">
                      <div className={`h-2 rounded-full ${score >= 80 ? 'bg-green-500' : score >= 70 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${score}%` }} />
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">{score}/100</span>
                      <span className={`font-bold px-2 py-0.5 rounded text-xs ${grade === 'A' ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' : grade === 'B' ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300' : 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300'}`}>Grade {grade}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-heading font-bold text-blue-900 dark:text-blue-300 text-lg">Term Average: 80.7 / 100</p>
                  <p className="text-blue-600 dark:text-blue-400 text-sm">Overall Grade: B+ · Position: 4th out of 32</p>
                </div>
                <span className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-lg">B+</span>
              </div>
            </section>

            {/* ── ATTENDANCE ── */}
            <section id="attendance">
              <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-gray-100 mb-6">✅ Attendance Record</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {[
                  { label: 'Days Present', value: '47', bg: 'bg-green-500'  },
                  { label: 'Days Absent',  value: '3',  bg: 'bg-red-500'    },
                  { label: 'Total Days',   value: '50', bg: 'bg-blue-600'   },
                  { label: 'Percentage',   value: '94%',bg: 'bg-yellow-500' },
                ].map(({ label, value, bg }) => (
                  <div key={label} className={`${bg} text-white rounded-xl p-4 text-center shadow`}>
                    <div className="font-heading font-bold text-2xl">{value}</div>
                    <div className="text-xs opacity-80 mt-1">{label}</div>
                  </div>
                ))}
              </div>
              <div className="overflow-x-auto rounded-xl shadow">
                <table className="w-full min-w-max text-sm">
                  <thead className="bg-green-700 dark:bg-gray-700 text-white">
                    <tr>{['Week','Days Present','Days Absent','Status'].map((h) => <th key={h} className="px-5 py-3 text-left font-semibold whitespace-nowrap">{h}</th>)}</tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-100 dark:divide-gray-700">
                    {attendanceWeeks.map(({ week, present, absent, status }, i) => (
                      <tr key={i} className={i % 2 === 0 ? '' : 'bg-gray-50 dark:bg-gray-750'}>
                        <td className="px-5 py-3 text-gray-800 dark:text-gray-200 whitespace-nowrap">{week}</td>
                        <td className="px-5 py-3 font-bold text-green-600 dark:text-green-400">{present} / 5</td>
                        <td className="px-5 py-3 font-bold text-red-600 dark:text-red-400">{absent}</td>
                        <td className="px-5 py-3">
                          <span className={`px-2 py-0.5 rounded text-xs font-bold ${status === 'Perfect' ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' : status === 'Good' ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300' : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300'}`}>{status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* ── ASSIGNMENTS ── */}
            <section id="assignments">
              <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-gray-100 mb-6">📝 Assignments</h2>
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { label: 'Total',     value: '6', bg: 'bg-blue-600'   },
                  { label: 'Pending',   value: '2', bg: 'bg-yellow-500' },
                  { label: 'Submitted', value: '4', bg: 'bg-green-600'  },
                ].map(({ label, value, bg }) => (
                  <div key={label} className={`${bg} text-white rounded-xl p-4 text-center shadow`}>
                    <div className="font-heading font-bold text-2xl">{value}</div>
                    <div className="text-xs opacity-80 mt-1">{label}</div>
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                {assignments.map(({ title, subject, due, status, score }) => (
                  <div key={title} className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow border border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 dark:text-gray-100">{title}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">📚 {subject} &nbsp;|&nbsp; 📅 Due: {due}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {score && <span className="font-heading font-bold text-green-600 dark:text-green-400 text-sm">{score}</span>}
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${status === 'Pending' ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300' : status === 'Submitted' ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300' : 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'}`}>{status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ── FEES ── */}
            <section id="fees">
              <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-gray-100 mb-6">💳 School Fees</h2>
              <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-6 flex items-start gap-3">
                <span className="text-2xl">⚠️</span>
                <div>
                  <p className="font-bold text-red-700 dark:text-red-300">Outstanding Balance: ₦300,000</p>
                  <p className="text-sm text-red-600 dark:text-red-400">Please settle your Term 2 balance and Term 3 fees. Contact the bursar for payment options.</p>
                </div>
              </div>
              <div className="overflow-x-auto rounded-xl shadow">
                <table className="w-full min-w-max text-sm">
                  <thead className="bg-blue-800 dark:bg-gray-700 text-white">
                    <tr>{['Term','Fee Amount','Amount Paid','Balance','Status','Date'].map((h) => <th key={h} className="px-5 py-3 text-left font-semibold whitespace-nowrap">{h}</th>)}</tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-100 dark:divide-gray-700">
                    {feesData.map(({ term, amount, paid, balance, status, date }, i) => (
                      <tr key={i} className={i % 2 === 0 ? '' : 'bg-gray-50 dark:bg-gray-750'}>
                        <td className="px-5 py-3 font-semibold text-gray-900 dark:text-gray-100 whitespace-nowrap">{term}</td>
                        <td className="px-5 py-3 text-gray-700 dark:text-gray-300 whitespace-nowrap">{amount}</td>
                        <td className="px-5 py-3 text-green-600 dark:text-green-400 font-bold whitespace-nowrap">{paid}</td>
                        <td className="px-5 py-3 text-red-600 dark:text-red-400 font-bold whitespace-nowrap">{balance}</td>
                        <td className="px-5 py-3 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded text-xs font-bold ${status === 'Paid' ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' : status === 'Partial' ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300' : 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300'}`}>{status}</span>
                        </td>
                        <td className="px-5 py-3 text-gray-500 dark:text-gray-400 whitespace-nowrap">{date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-5 flex justify-end">
                <button className="px-6 py-3 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded-xl shadow transition-colors">💳 Make a Payment</button>
              </div>
            </section>

            {/* ── MESSAGES ── */}
            <section id="messages">
              <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-gray-100 mb-6 flex items-center gap-2">
                ✉️ Messages
                <span className="ml-1 px-2 py-0.5 rounded-full bg-red-500 text-white text-xs font-bold">2 New</span>
              </h2>
              <div className="space-y-3">
                {messages.map(({ from, role, time, msg, read }, i) => (
                  <div key={i} className={`flex items-start gap-4 p-5 rounded-xl shadow border transition-all ${read ? 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700' : 'bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800 border-l-4 border-l-blue-500'}`}>
                    <div className="w-11 h-11 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 flex items-center justify-center font-bold text-sm flex-shrink-0">
                      {from.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-0.5">
                        <span className="font-semibold text-gray-900 dark:text-gray-100 text-sm">{from}</span>
                        <span className="text-xs text-gray-400 dark:text-gray-500">· {role}</span>
                        {!read && <span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{msg}</p>
                    </div>
                    <span className="text-xs text-gray-400 dark:text-gray-500 flex-shrink-0 mt-0.5">{time}</span>
                  </div>
                ))}
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}
