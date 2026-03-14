/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          50:  '#fff4ee',
          100: '#ffe5d0',
          400: '#f5843a',
          500: '#ec5b13',
          600: '#d44a0b',
          700: '#b03c08',
          900: '#6b220a',
        },
        terminal: '#0f172a',
      },
    },
  },
  plugins: [],
}
