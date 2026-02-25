/** @type {import('tailwindcss').Config} */

// ─────────────────────────────────────────────────────────────
// TAILWIND CONFIG
// - darkMode: 'class' means dark mode is toggled by adding
//   the 'dark' class to the <html> element (we control this
//   with our dark mode button).
// - content: tells Tailwind which files to scan so unused
//   styles get purged in production.
// ─────────────────────────────────────────────────────────────

module.exports = {
  // Enable class-based dark mode toggling
  darkMode: 'class',

  // Scan all JS/JSX/TS/TSX files inside src/
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],

  theme: {
    extend: {
      // Custom font families used across the app
      fontFamily: {
        heading: ['Georgia', 'serif'],
        body: ['Trebuchet MS', 'sans-serif'],
      },

      // Custom school brand colors
      colors: {
        school: {
          blue:   '#1e40af', // Primary brand blue
          green:  '#15803d', // Success / attendance green
          red:    '#b91c1c', // Alert / urgent red
          gold:   '#d97706', // Accent / award gold
          dark:   '#0f172a', // Deep dark background
        },
      },

      // Custom animation keyframes
      keyframes: {
        fadeInUp: {
          '0%':   { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%':   { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },

      // Attach keyframes to utility class names
      animation: {
        fadeInUp: 'fadeInUp 0.6s ease forwards',
        slideIn:  'slideIn 0.4s ease forwards',
      },
    },
  },

  plugins: [],
};
