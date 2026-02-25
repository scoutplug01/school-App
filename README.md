# 🎓 EduBright Academy — School App

A fully responsive, dark-mode-enabled school management frontend built with **Next.js 14** and **Tailwind CSS only** (no global CSS classes).

---

## 📁 Folder Structure

```
school-app/
├── src/
│   ├── app/
│   │   ├── layout.js          # Root layout (Navbar + Footer on every page)
│   │   ├── globals.css        # ONLY Tailwind @tailwind directives
│   │   ├── page.js            # Home page — ALL assignment requirements here
│   │   ├── about/page.js      # About the school
│   │   ├── admissions/page.js # Application form + fees table
│   │   ├── contact/page.js    # Contact form + info
│   │   ├── portal/page.js     # Student portal dashboard
│   │   └── admin/page.js      # Admin dashboard
│   │
│   ├── components/
│   │   ├── Navbar.js          # Sticky navbar + dark mode toggle button
│   │   ├── Footer.js          # 3-column responsive footer
│   │   ├── Hero.js            # Home page hero banner
│   │   ├── Card.js            # Reusable info card
│   │   ├── Button.js          # Reusable button (4 variants)
│   │   └── Sidebar.js         # Portal/Admin sidebar nav
│   │
│   ├── features/
│   │   ├── students/index.js  # Student data + helpers
│   │   ├── teachers/index.js  # Teacher data + helpers
│   │   ├── courses/index.js   # Course catalog + helpers
│   │   └── auth/index.js      # Auth roles + mock login
│   │
│   ├── services/
│   │   └── api.js             # API service layer (mock data)
│   │
│   ├── store/
│   │   └── index.js           # Global state (Context + useReducer)
│   │
│   └── types/
│       └── index.js           # JSDoc type definitions
│
├── tailwind.config.js         # Tailwind config (darkMode: 'class')
├── postcss.config.js          # PostCSS for Tailwind
├── next.config.js             # Next.js config
└── package.json               # Dependencies
```

---

## ✅ Assignment Requirements Covered

### Requirement 1 — Paragraph with responsive text size
- Location: `src/app/page.js` (Home page)
- Classes used: `text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl`

### Requirement 2 — Background color changes with screen size
- Location: `src/app/page.js` (Home page, responsive bg section)
- Classes used: `bg-blue-100 md:bg-green-100 lg:bg-red-100`
- Mobile = Blue, Tablet = Green, Desktop = Red

### Requirement 3 — Two boxes stacked on mobile, side-by-side on desktop
- Location: `src/app/page.js` (Announcements + Events boxes)
- Classes used: `flex flex-col md:flex-row`

### Requirement 4 — Grid that changes columns
- Location: `src/app/page.js` (Subjects grid)
- Classes used: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`

### Dark Mode 1 — Dark mode colors
- Every component uses `dark:` prefix Tailwind classes
- Example: `bg-white dark:bg-gray-800`, `text-gray-900 dark:text-gray-100`

### Dark Mode 2 — Toggle button
- Location: `src/components/Navbar.js`
- Adds/removes `dark` class on `<html>` element

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🎨 Design Decisions

- **No global CSS** — all styling via Tailwind utility classes only
- **darkMode: 'class'** — controlled by Navbar toggle button
- **Fully responsive** — mobile → tablet → desktop breakpoints
- **All comments** — every file has detailed inline comments explaining each Tailwind class and decision
