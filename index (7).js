// ─────────────────────────────────────────────────────────────
// app/admin/page.js  →  Admin Dashboard  ("/admin")
// COMPLETE VERSION — all sidebar menu items now have sections:
//   ✅ Dashboard  ✅ Students  ✅ Teachers  ✅ Courses
//   ✅ Timetable  ✅ Fees      ✅ Reports   ✅ Settings
// ─────────────────────────────────────────────────────────────
import Sidebar from '../../components/Sidebar';
import Card from '../../components/Card';

export const metadata = { title: 'Admin — EduBright Academy' };

export default function AdminPage() {

  const adminLinks = [
    { label: 'Dashboard', href: '#dashboard', icon: '📊' },
    { label: 'Students',  href: '#students',  icon: '👨‍🎓' },
    { label: 'Teachers',  href: '#teachers',  icon: '👩‍🏫' },
    { label: 'Courses',   href: '#courses',   icon: '📚' },
    { label: 'Timetable', href: '#timetable', icon: '🗓️' },
    { label: 'Fees',      href: '#fees',      icon: '💳' },
    { label: 'Reports',   href: '#reports',   icon: '📋' },
    { label: 'Settings',  href: '#settings',  icon: '⚙️' },
  ];

  const activity = [
    { time: '2h ago', msg: 'New admission application from Chidi Eze',  type: 'green' },
    { time: '3h ago', msg: 'Fee payment received from Mrs. Adeyemi',    type: 'blue'  },
    { time: '5h ago', msg: 'Timetable updated for JSS 2A',              type: 'gold'  },
    { time: '1d ago', msg: 'Teacher Mrs. Bello submitted term report',   type: 'green' },
    { time: '1d ago', msg: '3 students marked absent today',            type: 'red'   },
  ];

  const students = [
    { name: 'Amara Okonkwo', class: 'JSS 3A',    status: 'Active',    fees: 'Paid'    },
    { name: 'Chidi Eze',     class: 'SSS 1B',    status: 'Active',    fees: 'Pending' },
    { name: 'Fatima Musa',   class: 'Primary 5', status: 'Active',    fees: 'Paid'    },
    { name: 'Tunde Olaiya',  class: 'JSS 1C',    status: 'Suspended', fees: 'Overdue' },
    { name: 'Grace Adeyemi', class: 'SSS 3A',    status: 'Active',    fees: 'Paid'    },
    { name: 'Bola Adewale',  class: 'JSS 2B',    status: 'Active',    fees: 'Paid'    },
    { name: 'Ngozi Obi',     class: 'SSS 2A',    status: 'Active',    fees: 'Partial' },
  ];

  const teachers = [
    { name: 'Mrs. Fatima Bello',   subject: 'Mathematics',      classes: 'JSS 1A, JSS 2A, SSS 1B', status: 'Active' },
    { name: 'Mr. Emeka Eze',       subject: 'English Language', classes: 'JSS 3A, SSS 2B',         status: 'Active' },
    { name: 'Dr. Nkechi Obi',      subject: 'Biology',          classes: 'SSS 1A, SSS 2A, SSS 3A', status: 'Active' },
    { name: 'Mr. Tunde Lawal',     subject: 'Physics',          classes: 'SSS 1A, SSS 2A',         status: 'Active' },
    { name: 'Miss Grace Adeyemi',  subject: 'Chemistry',        classes: 'SSS 1B, SSS 2B, SSS 3A', status: 'Active' },
    { name: 'Mr. Bola Adewale',    subject: 'Computer Science', classes: 'JSS 1–3, SSS 1A',        status: 'Active' },
    { name: 'Mrs. Ngozi Lawal',    subject: 'Geography',        classes: 'JSS 2A, JSS 3A',         status: 'On Leave'},
  ];

  const courses = [
    { code: 'C01', name: 'Mathematics',      level: 'All',  credits: 4, teacher: 'Mrs. Fatima Bello'   },
    { code: 'C02', name: 'English Language', level: 'All',  credits: 4, teacher: 'Mr. Emeka Eze'       },
    { code: 'C03', name: 'Biology',          level: 'SSS',  credits: 3, teacher: 'Dr. Nkechi Obi'      },
    { code: 'C04', name: 'Physics',          level: 'SSS',  credits: 3, teacher: 'Mr. Tunde Lawal'     },
    { code: 'C05', name: 'Chemistry',        level: 'SSS',  credits: 3, teacher: 'Miss Grace Adeyemi'  },
    { code: 'C06', name: 'Computer Science', level: 'All',  credits: 3, teacher: 'Mr. Bola Adewale'    },
    { code: 'C07', name: 'Geography',        level: 'All',  credits: 2, teacher: 'Mrs. Ngozi Lawal'    },
    { code: 'C08', name: 'History',          level: 'JSS',  credits: 2, teacher: 'TBD'                 },
  ];

  const timetable = [
    { period: '1 (8:00–9:00)',    mon: 'Maths',        tue: 'English',   wed: 'Biology',     thu: 'Physics',      fri: 'Chemistry'   },
    { period: '2 (9:00–10:00)',   mon: 'English',      tue: 'Maths',     wed: 'Chemistry',   thu: 'Biology',      fri: 'Maths'       },
    { period: '3 (10:30–11:30)',  mon: 'Physics',      tue: 'History',   wed: 'Maths',       thu: 'Chemistry',    fri: 'English'     },
    { period: '4 (11:30–12:30)',  mon: 'Computer Sc.', tue: 'Geography', wed: 'English',     thu: 'Computer Sc.', fri: 'History'     },
  ];

  const feesData = [
    { student: 'Amara Okonkwo',  class: 'JSS 3A',    amount: '₦200,000', paid: '₦200,000', balance: '₦0',       status: 'Paid'    },
    { student: 'Chidi Eze',      class: 'SSS 1B',    amount: '₦200,000', paid: '₦100,000', balance: '₦100,000', status: 'Partial' },
    { student: 'Fatima Musa',    class: 'Primary 5', amount: '₦150,000', paid: '₦150,000', balance: '₦0',       status: 'Paid'    },
    { student: 'Tunde Olaiya',   class: 'JSS 1C',    amount: '₦200,000', paid: '₦0',       balance: '₦200,000', status: 'Unpaid'  },
    { student: 'Grace Adeyemi',  class: 'SSS 3A',    amount: '₦200,000', paid: '₦200,000', balance: '₦0',       status: 'Paid'    },
    { student: 'Ngozi Obi',      class: 'SSS 2A',    amount: '₦200,000', paid: '₦50,000',  balance: '₦150,000', status: 'Partial' },
  ];

  const reports = [
    { title: 'Term 2 Academic Performance Report',  type: 'Academic', date: 'Feb 20, 2025', status: 'Ready'   },
    { title: 'JSS 3 Mock Exam Analysis',            type: 'Exams',    date: 'Feb 15, 2025', status: 'Ready'   },
    { title: 'Student Attendance — February 2025',  type: 'Attendance',date: 'Feb 28, 2025',status: 'Pending' },
    { title: 'Fee Collection Summary — Term 2',     type: 'Finance',  date: 'Feb 25, 2025', status: 'Ready'   },
    { title: 'Staff Performance Review Q1',         type: 'HR',       date: 'Mar 1, 2025',  status: 'Pending' },
  ];

  return (
    <div>
      {/* Banner */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-950 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-heading font-bold text-3xl md:text-4xl text-white">Admin Dashboard</h1>
            <p className="text-gray-300 dark:text-gray-400 text-sm mt-1">School management overview — EduBright Academy</p>
          </div>
          <div className="flex gap-3 flex-wrap">
            {[
              { label: 'Students', value: '1,247', bg: 'bg-blue-600'   },
              { label: 'Teachers', value: '89',    bg: 'bg-green-600'  },
              { label: 'Alerts',   value: '3',     bg: 'bg-red-500'    },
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

          {/* Sticky sidebar */}
          <div className="md:sticky md:top-20 md:self-start">
            <Sidebar links={adminLinks} title="Admin Menu" />
          </div>

          {/* All content sections */}
          <div className="flex-1 space-y-14">

            {/* ── DASHBOARD ── */}
            <section id="dashboard">
              <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-gray-100 mb-6">📊 Dashboard Overview</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[
                  { icon: '👨‍🎓', label: 'Total Students',  value: '1,247', color: 'blue'  },
                  { icon: '👩‍🏫', label: 'Teachers',         value: '89',    color: 'green' },
                  { icon: '📚',  label: 'Active Courses',   value: '42',    color: 'gold'  },
                  { icon: '💳',  label: 'Fees Collected',   value: '₦62M',  color: 'red'   },
                ].map((stat) => (
                  <Card key={stat.label} title={stat.label} icon={stat.icon} color={stat.color}>
                    <p className="text-2xl font-heading font-bold text-gray-800 dark:text-gray-200">{stat.value}</p>
                  </Card>
                ))}
              </div>
              {/* Activity feed inline on dashboard */}
              <h3 className="font-heading font-bold text-lg text-gray-900 dark:text-gray-100 mb-3">🔔 Recent Activity</h3>
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow divide-y divide-gray-100 dark:divide-gray-700 overflow-hidden">
                {activity.map(({ time, msg, type }, i) => (
                  <div key={i} className="flex items-start gap-3 p-4">
                    <span className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${type === 'green' ? 'bg-green-500' : type === 'blue' ? 'bg-blue-500' : type === 'gold' ? 'bg-yellow-500' : 'bg-red-500'}`} />
                    <div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">{msg}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ── STUDENTS ── */}
            <section id="students">
              <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-gray-100 mb-6">👨‍🎓 Students</h2>
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { label: 'Total Enrolled', value: '1,247', bg: 'bg-blue-600'  },
                  { label: 'Active',         value: '1,230', bg: 'bg-green-600' },
                  { label: 'Suspended',      value: '17',    bg: 'bg-red-500'   },
                ].map(({ label, value, bg }) => (
                  <div key={label} className={`${bg} text-white rounded-xl p-4 text-center shadow`}>
                    <div className="font-heading font-bold text-2xl">{value}</div>
                    <div className="text-xs opacity-80 mt-1">{label}</div>
                  </div>
                ))}
              </div>
              <div className="overflow-x-auto rounded-xl shadow">
                <table className="w-full min-w-max text-sm">
                  <thead className="bg-gray-800 dark:bg-gray-700 text-white">
                    <tr>{['Name','Class','Status','Fees','Action'].map((h) => <th key={h} className="px-4 py-3 text-left font-semibold whitespace-nowrap">{h}</th>)}</tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-100 dark:divide-gray-700">
                    {students.map((s) => (
                      <tr key={s.name} className="hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
                        <td className="px-4 py-3 font-semibold text-gray-900 dark:text-gray-100 whitespace-nowrap">{s.name}</td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400 whitespace-nowrap">{s.class}</td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded text-xs font-bold ${s.status === 'Active' ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' : 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300'}`}>{s.status}</span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded text-xs font-bold ${s.fees === 'Paid' ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300' : s.fees === 'Pending' ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300' : 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300'}`}>{s.fees}</span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <button className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-semibold">View</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* ── TEACHERS ── */}
            <section id="teachers">
              <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-gray-100 mb-6">👩‍🏫 Teachers</h2>
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { label: 'Total Staff',  value: '89', bg: 'bg-green-600' },
                  { label: 'Active',       value: '85', bg: 'bg-blue-600'  },
                  { label: 'On Leave',     value: '4',  bg: 'bg-yellow-500'},
                ].map(({ label, value, bg }) => (
                  <div key={label} className={`${bg} text-white rounded-xl p-4 text-center shadow`}>
                    <div className="font-heading font-bold text-2xl">{value}</div>
                    <div className="text-xs opacity-80 mt-1">{label}</div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {teachers.map(({ name, subject, classes, status }) => (
                  <div key={name} className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow border border-gray-100 dark:border-gray-700 flex items-start gap-4">
                    {/* Avatar */}
                    <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 flex items-center justify-center font-bold text-lg flex-shrink-0">
                      {name.charAt(name.lastIndexOf(' ') + 1)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <p className="font-heading font-bold text-gray-900 dark:text-gray-100 text-sm">{name}</p>
                        <span className={`px-2 py-0.5 rounded text-xs font-bold flex-shrink-0 ${status === 'Active' ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300'}`}>{status}</span>
                      </div>
                      <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold mt-0.5">{subject}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Classes: {classes}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ── COURSES ── */}
            <section id="courses">
              <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-gray-100 mb-6">📚 Courses</h2>
              <div className="overflow-x-auto rounded-xl shadow">
                <table className="w-full min-w-max text-sm">
                  <thead className="bg-blue-800 dark:bg-gray-700 text-white">
                    <tr>{['Code','Course Name','Level','Credits/Wk','Assigned Teacher'].map((h) => <th key={h} className="px-5 py-3 text-left font-semibold whitespace-nowrap">{h}</th>)}</tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-100 dark:divide-gray-700">
                    {courses.map(({ code, name, level, credits, teacher }, i) => (
                      <tr key={code} className={i % 2 === 0 ? '' : 'bg-gray-50 dark:bg-gray-750'}>
                        <td className="px-5 py-3 font-mono text-xs font-bold text-blue-600 dark:text-blue-400">{code}</td>
                        <td className="px-5 py-3 font-semibold text-gray-900 dark:text-gray-100 whitespace-nowrap">{name}</td>
                        <td className="px-5 py-3">
                          <span className={`px-2 py-0.5 rounded text-xs font-bold ${level === 'All' ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300' : level === 'SSS' ? 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300' : 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'}`}>{level}</span>
                        </td>
                        <td className="px-5 py-3 text-gray-700 dark:text-gray-300">{credits} hrs</td>
                        <td className="px-5 py-3 text-gray-600 dark:text-gray-400 whitespace-nowrap">{teacher}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* ── TIMETABLE ── */}
            <section id="timetable">
              <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-gray-100 mb-6">🗓️ School Timetable (JSS 3A)</h2>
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
              <div className="mt-4 flex justify-end">
                <button className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded-xl text-sm transition-colors">✏️ Edit Timetable</button>
              </div>
            </section>

            {/* ── FEES ── */}
            <section id="fees">
              <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-gray-100 mb-6">💳 Fee Management</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {[
                  { label: 'Total Expected', value: '₦249M', bg: 'bg-blue-600'   },
                  { label: 'Collected',      value: '₦62M',  bg: 'bg-green-600'  },
                  { label: 'Outstanding',    value: '₦187M', bg: 'bg-red-500'    },
                  { label: '% Collected',    value: '25%',   bg: 'bg-yellow-500' },
                ].map(({ label, value, bg }) => (
                  <div key={label} className={`${bg} text-white rounded-xl p-4 text-center shadow`}>
                    <div className="font-heading font-bold text-xl">{value}</div>
                    <div className="text-xs opacity-80 mt-1">{label}</div>
                  </div>
                ))}
              </div>
              <div className="overflow-x-auto rounded-xl shadow">
                <table className="w-full min-w-max text-sm">
                  <thead className="bg-gray-800 dark:bg-gray-700 text-white">
                    <tr>{['Student','Class','Amount','Paid','Balance','Status'].map((h) => <th key={h} className="px-4 py-3 text-left font-semibold whitespace-nowrap">{h}</th>)}</tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-100 dark:divide-gray-700">
                    {feesData.map(({ student, class: cls, amount, paid, balance, status }, i) => (
                      <tr key={student} className={i % 2 === 0 ? '' : 'bg-gray-50 dark:bg-gray-750'}>
                        <td className="px-4 py-3 font-semibold text-gray-900 dark:text-gray-100 whitespace-nowrap">{student}</td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400 whitespace-nowrap">{cls}</td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300 whitespace-nowrap">{amount}</td>
                        <td className="px-4 py-3 text-green-600 dark:text-green-400 font-bold whitespace-nowrap">{paid}</td>
                        <td className="px-4 py-3 text-red-600 dark:text-red-400 font-bold whitespace-nowrap">{balance}</td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded text-xs font-bold ${status === 'Paid' ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' : status === 'Partial' ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300' : 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300'}`}>{status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* ── REPORTS ── */}
            <section id="reports">
              <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-gray-100 mb-6">📋 Reports</h2>
              <div className="space-y-3">
                {reports.map(({ title, type, date, status }) => (
                  <div key={title} className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow border border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 dark:text-gray-100">{title}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">📁 {type} &nbsp;|&nbsp; 📅 {date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${status === 'Ready' ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300'}`}>{status}</span>
                      {status === 'Ready' && (
                        <button className="text-xs px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition-colors">⬇ Download</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ── SETTINGS ── */}
            <section id="settings">
              <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-gray-100 mb-6">⚙️ School Settings</h2>
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow border border-gray-100 dark:border-gray-700 divide-y divide-gray-100 dark:divide-gray-700 overflow-hidden">
                {[
                  { label: 'School Name',         value: 'EduBright Academy',         icon: '🏫' },
                  { label: 'School Address',       value: '123 Education Lane, Abuja', icon: '📍' },
                  { label: 'Contact Email',        value: 'info@edubright.ng',         icon: '✉️' },
                  { label: 'Phone Number',         value: '+234 800 EDU BRIGHT',       icon: '📞' },
                  { label: 'Current Session',      value: '2024 / 2025',               icon: '📅' },
                  { label: 'Current Term',         value: 'Second Term',               icon: '🗓️' },
                  { label: 'Max Students/Class',   value: '35',                        icon: '👨‍🎓' },
                ].map(({ label, value, icon }) => (
                  <div key={label} className="flex items-center justify-between px-6 py-4 gap-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{icon}</span>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-semibold">{label}</p>
                        <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm mt-0.5">{value}</p>
                      </div>
                    </div>
                    <button className="text-xs px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 font-semibold transition-colors flex-shrink-0">
                      ✏️ Edit
                    </button>
                  </div>
                ))}
              </div>
              {/* Save changes button */}
              <div className="mt-5 flex justify-end">
                <button className="px-6 py-3 bg-gray-900 dark:bg-gray-700 hover:bg-gray-800 text-white font-bold rounded-xl shadow transition-colors">💾 Save All Changes</button>
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}
