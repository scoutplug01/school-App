// ─────────────────────────────────────────────────────────────
// app/contact/page.js  →  Contact Page  ("/contact")
// Shows contact info + a contact form.
// ─────────────────────────────────────────────────────────────

export const metadata = { title: 'Contact — EduBright Academy' };

export default function ContactPage() {

  // ── Contact info cards ───────────────────────────────────
  const contacts = [
    { icon: '📍', label: 'Address',         value: '123 Education Lane, Abuja, Nigeria' },
    { icon: '📞', label: 'Phone',           value: '+234 800 EDU BRIGHT' },
    { icon: '✉️', label: 'Email',           value: 'info@edubright.ng' },
    { icon: '🕒', label: 'Opening Hours',   value: 'Mon – Fri: 7:30AM – 4:00PM' },
  ];

  return (
    <div>

      {/* ── Banner ──────────────────────────────────────────── */}
      <div className="bg-gradient-to-r from-red-900 to-red-700 dark:from-gray-950 dark:to-gray-800 py-16 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-heading font-bold text-4xl md:text-5xl text-white mb-4">Contact Us</h1>
        <p className="text-red-200 dark:text-gray-400 max-w-xl mx-auto">
          Have questions? We&apos;re always happy to help. Reach out to us below.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* ── Two-column layout: form left, info right ──────── */}
        {/* flex-col on mobile, md:flex-row on desktop           */}
        <div className="flex flex-col md:flex-row gap-12">

          {/* ── Contact form ──────────────────────────────────── */}
          <div className="flex-1">
            <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-gray-100 mb-6">
              Send a Message
            </h2>

            <div className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Your Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"
                  placeholder="Full name"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"
                  placeholder="you@example.com"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Subject</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"
                  placeholder="How can we help?"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Message</label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500 text-sm resize-none"
                  placeholder="Write your message here..."
                />
              </div>

              {/* Submit */}
              <button
                type="button"
                className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-base transition-colors duration-200 shadow"
              >
                Send Message ✉️
              </button>
            </div>
          </div>

          {/* ── Contact info cards ────────────────────────────── */}
          <div className="w-full md:w-80 lg:w-96 space-y-4">
            <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-gray-100 mb-6">
              Get in Touch
            </h2>
            {contacts.map(({ icon, label, value }) => (
              <div key={label} className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow border border-gray-100 dark:border-gray-700 flex items-start gap-4">
                <div className="text-2xl flex-shrink-0 w-10 h-10 bg-red-50 dark:bg-red-950 rounded-lg flex items-center justify-center">
                  {icon}
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-red-600 dark:text-red-400 mb-0.5">{label}</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{value}</p>
                </div>
              </div>
            ))}

            {/* Google Maps placeholder */}
            <div className="bg-gray-200 dark:bg-gray-700 rounded-xl h-48 flex items-center justify-center text-gray-500 dark:text-gray-400 text-sm mt-4">
              🗺️ Map goes here
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
