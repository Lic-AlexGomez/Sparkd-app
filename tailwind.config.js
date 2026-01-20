/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'neon-pink': '#d946ef',
        'neon-blue': '#3b82f6',
        'background-dark': '#050508',
        'surface-dark': '#111116',
      },
      fontFamily: {
        'display': ['Orbitron', 'sans-serif'],
      },
    },
  },
  plugins: [],
}