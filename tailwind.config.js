/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#0f1419',
        'dark-surface': '#1a1f2e',
        'dark-card': '#252b3d',
        'dark-border': '#2d3748',
        'blue-accent': '#3b82f6',
        'blue-hover': '#2563eb',
      }
    },
  },
  plugins: [],
}