/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#102B6A',
        'primary-dark': '#0B1F3A',
        secondary: '#102B6A',
        accent: '#DCE8FF',
        'light-bg': '#F5F7FC',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}