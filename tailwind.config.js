/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-blue': '#0a142f',
        'gold': '#d4af37',
        'beige': '#f5f1e8',
        'gold-light': '#e8d08a',
        'gold-dark': '#b8941f',
        'dark-blue-light': '#1a2a4f',
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

