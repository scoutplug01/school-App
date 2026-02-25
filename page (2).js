// ─────────────────────────────────────────────────────────────
// app/admissions/page.js  →  Admissions Page  ("/admissions")
// Shows admission process, requirements, and a simple form.
// ─────────────────────────────────────────────────────────────

export const metadata = { title: 'Admissions — EduBright Academy' };

export default function AdmissionsPage() {

  // ── Admission steps ───────────────────────────────────────
  const steps = [
    { step: '01', title: 'Submit Application',  desc: 'Fill out the online or physical application form.', icon: '📝' },
    { step: '02', title: 'Pay Application Fee', desc: '₦5,000 application fee is required to process.', icon: '💳' },
    { step: '03', title: 'Entrance Exam',        desc: 'Students sit a placement exam (Maths + English).', icon: '📝' },
    { step: '04', title: 'Interview',            desc: 'Shortlisted applicants attend a brief interview.', icon: '🎤' },
    { step: '05', title: 'Admission Letter',     desc: 'Successful students receive their offer letter.', icon: '✉️' },
    { step: '06', title: 'Enrolment',            desc: 'Pay fees, collect uniforms, and get started!', icon: '🎓' },
  ];

  // ── Tuition fees table data ───────────────────────────────
  const fees = [
    { level: 'Nursery (1–2)',           termly: '₦120,000', annual: '₦360,000' },
    { level: 'Primary (1–6)',           termly: '₦150,000', annual: '₦450,000' },
    { level: 'JSS (1–3)',               termly: '₦200,000', annual: '₦600,000' },
    { level: 'SSS (1–3)',               termly: '₦250,000', annual: '₦750,000' },
  ];

  return (
    <div>

      {/* ── Banner ──────────────────────────────────────────── */}
      <div className="bg-gradient-to-r from-green-900 to-green-700 dark:from-gray-950 dark:to-gray-800 py-16 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-heading font-bold text-4xl md:text-5xl text-white mb-4">Admissions</h1>
        <p className="text-green-200 dark:text-gray-400 max-w-2xl mx-auto">
          We welcome applications for all levels. Find out how to become part of the EduBright family.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">

        {/* ── Steps grid: 1 col → 2 col → 3 col ────────────── */}
        <div>
          <h2 className="font-heading font-bold text-3xl text-gray-900 dark:text-gray-100 mb-8 text-center">
            How to Apply
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {steps.map(({ step, title, desc, icon }) => (
              <div key={step} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow">
                {/* Step number badge */}
                <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 font-bold text-sm flex items-center justify-center mb-3">
                  {step}
                </div>
                <div className="text-2xl mb-2">{icon}</div>
                <h3 className="font-heading font-bold text-lg text-gray-900 dark:text-gray-100 mb-1">{title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Fees table: responsive scroll on mobile ────────── */}
        <div>
          <h2 className="font-heading font-bold text-3xl text-gray-900 dark:text-gray-100 mb-6 text-center">
            School Fees 2025/2026
          </h2>
          {/* overflow-x-auto: allows horizontal scroll on small screens */}
          <div className="overflow-x-auto rounded-2xl shadow">
            <table className="w-full min-w-max text-sm bg-white dark:bg-gray-800">
              {/* Table head */}
              <thead className="bg-green-700 dark:bg-green-900 text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">Level</th>
                  <th className="px-6 py-4 text-left font-semibold">Per Term</th>
                  <th className="px-6 py-4 text-left font-semibold">Annual Total</th>
                </tr>
              </thead>
              {/* Table body */}
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {fees.map((row, i) => (
                  // Alternating row bg: even rows slightly grey
                  <tr key={row.level} className={i % 2 === 0 ? 'bg-white dark:bg-gray-800' : 'bg-gray-50 dark:bg-gray-750'}>
                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-gray-100">{row.level}</td>
                    <td className="px-6 py-4 text-green-700 dark:text-green-400">{row.termly}</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{row.annual}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-gray-400 text-center">
            * Fees are subject to review. Contact accounts for current rates.
          </p>
        </div>

        {/* ── Application form ──────────────────────────────── */}
        <div className="max-w-2xl mx-auto">
          <h2 className="font-heading font-bold text-3xl text-gray-900 dark:text-gray-100 mb-6 text-center">
            Start Your Application
          </h2>

          {/* Form wrapper */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-100 dark:border-gray-700">

            {/* Two-column row: first name + last name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">First Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Amara"
                  className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Last Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Okonkwo"
                  className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                />
              </div>
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Parent/Guardian Email *</label>
              <input
                type="email"
                placeholder="parent@example.com"
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
              />
            </div>

            {/* Level applying for */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Level Applying For *</label>
              <select className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm">
                <option value="">-- Select Level --</option>
                <option>Nursery 1</option>
                <option>Nursery 2</option>
                <option>Primary 1</option>
                <option>Primary 2</option>
                <option>Primary 3</option>
                <option>JSS 1</option>
                <option>JSS 2</option>
                <option>SSS 1</option>
                <option>SSS 2</option>
              </select>
            </div>

            {/* Message / notes */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Additional Information</label>
              <textarea
                rows={4}
                placeholder="Any special needs, questions, or notes..."
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm resize-none"
              />
            </div>

            {/* Submit button — full width */}
            <button
              type="button"
              className="w-full py-3 rounded-xl bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600 text-white font-bold text-base transition-colors duration-200 shadow"
            >
              Submit Application ✉️
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
